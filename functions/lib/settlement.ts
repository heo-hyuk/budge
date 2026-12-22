/// <reference types="@cloudflare/workers-types" />
import { getCardBillingPeriod } from './billing'

// 카드 정산기에서 소스로 선택한 결제방법(예: "예정")으로 등록된 수입은 아직 실제
// 입금이 확인되지 않은 상태라 정산·예산·잔액·계산기·세금 추정 등 모든 합산에서
// 제외한다(거래 목록 자체에는 그대로 보임 — 그건 /api/transactions가 처리, 여기
// 정산 집계만 제외). 카드정산기에서 확인하면 payment_method가 바뀌어 자연히 합산에
// 포함됨. functions/lib/tax.ts(세금 추정)도 이 상수를 그대로 재사용함
export const EXCLUDE_PENDING_SETTLEMENT_SQL =
  'AND payment_method NOT IN (SELECT payment_method FROM card_settlement_source_payment_methods WHERE user_id = ?)'

export interface SettlementTransaction {
  id: string
  type: 'income' | 'expense'
  category: string
  amount: number
  memo: string
  date: string
  merchant: string
  payment_method: string
  card_id: string
  benefit_id: string
  point_discount: number
  created_at: string
}

export interface DailySettlementResult {
  date: string
  prev_balance: number
  incomes: SettlementTransaction[]
  income_total: number
  expenses: SettlementTransaction[]
  expense_total: number
  today_balance: number
}

/**
 * 일일 정산 계산
 * 전일잔액 기준 = 이 날짜 이전 전체 거래 누적(수입-지출) — 실제 종이 가계부의 "전월이월"
 * 개념과 동일하게 월 경계에서 리셋되지 않고 이어짐. (이전 버전은 "해당 월 1일부터"로
 * 매달 0에서 다시 시작하게 만들어뒀었는데, 이전 달까지 기록한 내용이 전일잔액에 전혀
 * 반영되지 않는 버그였음 — 실사용 계정에서 발견되어 전체 누적으로 수정)
 */
export async function calculateDailySettlement(
  db: D1Database,
  userId: string,
  date: string,  // 'YYYY-MM-DD'
): Promise<DailySettlementResult> {
  // 거래일 기준 집계 — 청구일로 날짜를 옮기는 개념이 없으므로 포인트도 현금처럼
  // 거래일에 그대로 나간 돈으로 취급(amount 그대로 합산)
  const { results: priorResults } = await db
    .prepare(`SELECT type, amount FROM transactions WHERE user_id = ? AND date < ? AND unsettled = 0 ${EXCLUDE_PENDING_SETTLEMENT_SQL}`)
    .bind(userId, date, userId)
    .all<{ type: 'income' | 'expense'; amount: number }>()

  const prev_balance = (priorResults ?? [])
    .reduce((s, t) => s + (t.type === 'income' ? t.amount : -t.amount), 0)

  const { results: todayResults } = await db
    .prepare(`SELECT * FROM transactions WHERE user_id = ? AND date = ? AND unsettled = 0 ${EXCLUDE_PENDING_SETTLEMENT_SQL} ORDER BY created_at ASC`)
    .bind(userId, date, userId)
    .all<SettlementTransaction>()

  const todayRows = todayResults ?? []
  const incomes  = todayRows.filter((t) => t.type === 'income')
  const expenses = todayRows.filter((t) => t.type === 'expense')
  const income_total  = incomes.reduce((s, t) => s + t.amount, 0)
  const expense_total = expenses.reduce((s, t) => s + t.amount, 0)
  const today_balance = prev_balance + income_total - expense_total

  return { date, prev_balance, incomes, income_total, expenses, expense_total, today_balance }
}

// ── 주간 정산 ────────────────────────────────────────

// 수입/지출 공통 — 분류명을 키로 하는 동적 버킷(+ total 키). 예전엔 수입만
// 소득/예금인출/기타 3그룹으로 묶었었는데, 사용자가 기본 분류(급여)를 지우고
// 커스텀 분류만 쓰면 전부 '기타'로 뭉개져 분류별 구분이 안 되는 문제가 있었음 —
// 지출과 동일하게 분류명 그대로 열로 보여주도록 통일(migration 021 다음 세션)
export interface CategoryBucket {
  [category: string]: number  // 카테고리별 합계 + total 키
}

export interface WeeklySettlementDay {
  date: string
  income: CategoryBucket
  expense: CategoryBucket
}

export interface WeeklySettlementResult {
  week_start: string
  week_end: string
  days: WeeklySettlementDay[]
  week_total: { income: CategoryBucket; expense: CategoryBucket }
  month_cumulative_total: { income: CategoryBucket; expense: CategoryBucket }
}

function addAmount(bucket: CategoryBucket, category: string, amount: number) {
  bucket[category] = (bucket[category] ?? 0) + amount
  bucket.total = (bucket.total ?? 0) + amount
}

function shiftDate(dateStr: string, days: number): string {
  const [y, m, d] = dateStr.split('-').map(Number)
  const dt = new Date(y, m - 1, d + days)
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${dt.getFullYear()}-${pad(dt.getMonth() + 1)}-${pad(dt.getDate())}`
}

/**
 * 주간 정산 계산 (week_start부터 7일)
 * 누계 = 그 주가 속한 달의 1일부터 week_end까지의 누적(주가 월 경계를 걸치면
 * week_start가 속한 달 기준으로 판단 — 종이 다이어리의 주간표가 한 달 페이지
 * 안에 속한다는 전제와 동일)
 */
export async function calculateWeeklySettlement(
  db: D1Database,
  userId: string,
  weekStart: string,  // 'YYYY-MM-DD', 월요일
): Promise<WeeklySettlementResult> {
  const weekEnd = shiftDate(weekStart, 6)
  const monthStart = `${weekStart.slice(0, 7)}-01`

  const { results } = await db
    .prepare(`SELECT * FROM transactions WHERE user_id = ? AND date >= ? AND date <= ? AND unsettled = 0 ${EXCLUDE_PENDING_SETTLEMENT_SQL} ORDER BY date ASC`)
    .bind(userId, monthStart, weekEnd, userId)
    .all<SettlementTransaction>()

  const rows = results ?? []

  const dayDates = Array.from({ length: 7 }, (_, i) => shiftDate(weekStart, i))
  const days: WeeklySettlementDay[] = dayDates.map((date) => ({
    date, income: {}, expense: {},
  }))
  const dayIndexByDate = new Map(days.map((d, i) => [d.date, i]))

  const weekTotal = { income: {} as CategoryBucket, expense: {} as CategoryBucket }
  const monthCumulative = { income: {} as CategoryBucket, expense: {} as CategoryBucket }

  // 거래일 기준 집계라 포인트도 현금처럼 거래일에 그대로 나간 돈으로 취급
  for (const tx of rows) {
    // 누계는 monthStart~weekEnd 전체(조회 범위 그대로)에 누적
    if (tx.type === 'income') addAmount(monthCumulative.income, tx.category, tx.amount)
    else addAmount(monthCumulative.expense, tx.category, tx.amount)

    const dayIdx = dayIndexByDate.get(tx.date)
    if (dayIdx === undefined) continue  // 이번 주 이전의 그 달 거래 — 누계에만 반영
    const bucket = days[dayIdx]
    if (tx.type === 'income') {
      addAmount(bucket.income, tx.category, tx.amount)
      addAmount(weekTotal.income, tx.category, tx.amount)
    } else {
      addAmount(bucket.expense, tx.category, tx.amount)
      addAmount(weekTotal.expense, tx.category, tx.amount)
    }
  }

  return { week_start: weekStart, week_end: weekEnd, days, week_total: weekTotal, month_cumulative_total: monthCumulative }
}

// ── 월간 정산 ────────────────────────────────────────

export interface MonthlySettlementDay {
  date: string
  income: CategoryBucket
  expense: CategoryBucket
}

export interface MonthlySettlementResult {
  month: string  // 'YYYY-MM'
  days: MonthlySettlementDay[]
  month_total: { income: CategoryBucket; expense: CategoryBucket }
}

export type SettlementBasis = 'billing' | 'transaction'

/**
 * 월간 정산 계산 — 해당 월의 모든 날짜를 행으로, 마지막에 월계
 *
 * basis='transaction'(거래일 기준, 기본값)이면 거래의 실제 date 그대로 집계.
 * basis='billing'(출금일 기준)이면 카드별 청구 리포트(MonthlyReport)와 합계가
 * 일치하도록, 카드 거래(체크카드 제외)는 실제 거래일이 아니라 그 카드의 청구일
 * (billingDate) 하루에 몰아서 집계한다 — 현금·계좌이체 등 카드 미연결 거래와
 * 체크카드(is_debit)는 청구주기 개념이 없어 거래일 그대로 사용
 */
export async function calculateMonthlySettlement(
  db: D1Database,
  userId: string,
  month: string,  // 'YYYY-MM'
  basis: SettlementBasis = 'transaction',
): Promise<MonthlySettlementResult> {
  const [y, m] = month.split('-').map(Number)
  const totalDays = new Date(y, m, 0).getDate()
  const monthStart = `${month}-01`
  const monthEnd = `${month}-${String(totalDays).padStart(2, '0')}`

  const dayDates = Array.from({ length: totalDays }, (_, i) => `${month}-${String(i + 1).padStart(2, '0')}`)
  const days: MonthlySettlementDay[] = dayDates.map((date) => ({
    date, income: {}, expense: {},
  }))
  const dayIndexByDate = new Map(days.map((d, i) => [d.date, i]))

  const monthTotal = { income: {} as CategoryBucket, expense: {} as CategoryBucket }

  // 날짜 이동이 없는 집계(거래일 기준 전부 + billing 기준의 현금/체크카드) —
  // 포인트도 현금처럼 거래일에 그대로 나간 돈으로 취급(amount 그대로 합산)
  function applyRows(rows: SettlementTransaction[], bucketDate?: string) {
    for (const tx of rows) {
      const dayIdx = dayIndexByDate.get(bucketDate ?? tx.date)
      if (dayIdx === undefined) continue
      const bucket = days[dayIdx]
      if (tx.type === 'income') {
        addAmount(bucket.income, tx.category, tx.amount)
        addAmount(monthTotal.income, tx.category, tx.amount)
      } else {
        addAmount(bucket.expense, tx.category, tx.amount)
        addAmount(monthTotal.expense, tx.category, tx.amount)
      }
    }
  }

  // billing 기준의 일반 카드(청구일로 날짜를 옮기는 경우) 전용 — 포인트는 카드에
  // 청구되지 않으므로 카드 청구분(amount-point_discount)만 billingDate에 몰아 넣는다.
  // 포인트분은 applyCardPointRows가 "이번 달 거래일" 기준으로 따로 더함 — 청구기간
  // 조회 결과 안에서 거래일 버킷에 넣으면, 마감일>결제일 카드(예: 결제 14·마감 30)는
  // 청구기간이 전월이라 거래일 버킷이 이번 달에 없어 포인트가 어느 달에도 안 잡힘
  function applyBillingCardRows(rows: SettlementTransaction[], billingDate: string) {
    const billIdx = dayIndexByDate.get(billingDate)
    if (billIdx === undefined) return
    for (const tx of rows) {
      if (tx.type === 'income') {
        addAmount(days[billIdx].income, tx.category, tx.amount)
        addAmount(monthTotal.income, tx.category, tx.amount)
        continue
      }
      const cardPortion = tx.amount - (tx.point_discount ?? 0)
      addAmount(days[billIdx].expense, tx.category, cardPortion)
      addAmount(monthTotal.expense, tx.category, cardPortion)
    }
  }

  function applyCardPointRows(rows: SettlementTransaction[]) {
    for (const tx of rows) {
      const pointPortion = tx.point_discount ?? 0
      if (tx.type !== 'expense' || pointPortion <= 0) continue
      const txIdx = dayIndexByDate.get(tx.date)
      if (txIdx === undefined) continue
      addAmount(days[txIdx].expense, tx.category, pointPortion)
      addAmount(monthTotal.expense, tx.category, pointPortion)
    }
  }

  if (basis === 'billing') {
    const { results: cardResults } = await db
      .prepare('SELECT id, billing_day, closing_day, is_debit FROM cards WHERE user_id = ?')
      .bind(userId)
      .all<{ id: string; billing_day: number; closing_day: number; is_debit: number }>()
    const cards = cardResults ?? []

    const { results: cashRows } = await db
      .prepare(`SELECT * FROM transactions WHERE user_id = ? AND card_id = '' AND date >= ? AND date <= ? AND unsettled = 0 ${EXCLUDE_PENDING_SETTLEMENT_SQL} ORDER BY date ASC`)
      .bind(userId, monthStart, monthEnd, userId)
      .all<SettlementTransaction>()
    applyRows(cashRows ?? [])

    for (const card of cards) {
      if (card.is_debit) {
        const { results } = await db
          .prepare(`SELECT * FROM transactions WHERE user_id = ? AND card_id = ? AND date >= ? AND date <= ? AND unsettled = 0 ${EXCLUDE_PENDING_SETTLEMENT_SQL} ORDER BY date ASC`)
          .bind(userId, card.id, monthStart, monthEnd, userId)
          .all<SettlementTransaction>()
        applyRows(results ?? [])
      } else {
        const { start, end, billingDate } = getCardBillingPeriod(month, card)
        const { results } = await db
          .prepare(`SELECT * FROM transactions WHERE user_id = ? AND card_id = ? AND date >= ? AND date <= ? AND unsettled = 0 ${EXCLUDE_PENDING_SETTLEMENT_SQL} ORDER BY date ASC`)
          .bind(userId, card.id, start, end, userId)
          .all<SettlementTransaction>()
        applyBillingCardRows(results ?? [], billingDate)

        const { results: pointRows } = await db
          .prepare(`SELECT * FROM transactions WHERE user_id = ? AND card_id = ? AND date >= ? AND date <= ? AND unsettled = 0 AND point_discount > 0 ${EXCLUDE_PENDING_SETTLEMENT_SQL} ORDER BY date ASC`)
          .bind(userId, card.id, monthStart, monthEnd, userId)
          .all<SettlementTransaction>()
        applyCardPointRows(pointRows ?? [])
      }
    }
  } else {
    const { results } = await db
      .prepare(`SELECT * FROM transactions WHERE user_id = ? AND date >= ? AND date <= ? AND unsettled = 0 ${EXCLUDE_PENDING_SETTLEMENT_SQL} ORDER BY date ASC`)
      .bind(userId, monthStart, monthEnd, userId)
      .all<SettlementTransaction>()
    applyRows(results ?? [])
  }

  return { month, days, month_total: monthTotal }
}

// ── 연간 정산 ────────────────────────────────────────

export interface AnnualSettlementMonth {
  month: string  // 'YYYY-MM'
  income: CategoryBucket
  expense: CategoryBucket
}

export interface AnnualSettlementResult {
  year: string  // 'YYYY'
  months: AnnualSettlementMonth[]
  year_total: { income: CategoryBucket; expense: CategoryBucket }
}

/**
 * 연간 정산 계산 — 1~12월을 행으로, 마지막에 연계
 *
 * basis='billing'이면 월간 정산(출금일 기준) 12개월치의 월계를 그대로 합산 —
 * 청구주기가 달력월을 넘나드는 계산을 한 곳에만 두고 월간 화면과 합계를 일치시킴
 */
export async function calculateAnnualSettlement(
  db: D1Database,
  userId: string,
  year: string,  // 'YYYY'
  basis: SettlementBasis = 'transaction',
): Promise<AnnualSettlementResult> {
  if (basis === 'billing') {
    const monthKeys = Array.from({ length: 12 }, (_, i) => `${year}-${String(i + 1).padStart(2, '0')}`)
    const monthly = await Promise.all(monthKeys.map((mk) => calculateMonthlySettlement(db, userId, mk, 'billing')))
    const yearTotal = { income: {} as CategoryBucket, expense: {} as CategoryBucket }
    const months: AnnualSettlementMonth[] = monthly.map((ms) => {
      for (const [cat, amt] of Object.entries(ms.month_total.income)) {
        if (cat !== 'total') addAmount(yearTotal.income, cat, amt)
      }
      for (const [cat, amt] of Object.entries(ms.month_total.expense)) {
        if (cat !== 'total') addAmount(yearTotal.expense, cat, amt)
      }
      return { month: ms.month, income: ms.month_total.income, expense: ms.month_total.expense }
    })
    return { year, months, year_total: yearTotal }
  }

  const yearStart = `${year}-01-01`
  const yearEnd = `${year}-12-31`

  const { results } = await db
    .prepare(`SELECT * FROM transactions WHERE user_id = ? AND date >= ? AND date <= ? AND unsettled = 0 ${EXCLUDE_PENDING_SETTLEMENT_SQL} ORDER BY date ASC`)
    .bind(userId, yearStart, yearEnd, userId)
    .all<SettlementTransaction>()

  const rows = results ?? []

  const monthKeys = Array.from({ length: 12 }, (_, i) => `${year}-${String(i + 1).padStart(2, '0')}`)
  const months: AnnualSettlementMonth[] = monthKeys.map((month) => ({
    month, income: {}, expense: {},
  }))
  const monthIndexByKey = new Map(months.map((mo, i) => [mo.month, i]))

  const yearTotal = { income: {} as CategoryBucket, expense: {} as CategoryBucket }

  // 거래일(월) 기준 집계라 포인트도 현금처럼 거래일에 그대로 나간 돈으로 취급
  for (const tx of rows) {
    const idx = monthIndexByKey.get(tx.date.slice(0, 7))
    if (idx === undefined) continue
    const bucket = months[idx]
    if (tx.type === 'income') {
      addAmount(bucket.income, tx.category, tx.amount)
      addAmount(yearTotal.income, tx.category, tx.amount)
    } else {
      addAmount(bucket.expense, tx.category, tx.amount)
      addAmount(yearTotal.expense, tx.category, tx.amount)
    }
  }

  return { year, months, year_total: yearTotal }
}
