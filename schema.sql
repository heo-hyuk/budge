-- ============================================================
-- schema.sql — 최종 상태 (모든 마이그레이션 001~030 포함)
-- ============================================================
-- 주의: 마이그레이션 파일 추가 시 반드시 이 파일도 동기화할 것
-- 로컬 초기화: npm run d1:init (wrangler d1 execute --local --file=./schema.sql)
-- ============================================================

-- ── 인증 ─────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  salt TEXT NOT NULL,
  name TEXT NOT NULL,
  iterations INTEGER NOT NULL DEFAULT 10000,  -- PBKDF2 반복횟수 (migration 007)
  nickname TEXT,  -- 헤더 표시용 (migration 012), NULL이면 name으로 폴백
  is_admin INTEGER NOT NULL DEFAULT 0,  -- 1 = 관리자(공지 작성/문의 답변 권한, migration 032)
  created_at TEXT NOT NULL
);

-- 관리자 계정 시드 (migration 032) — 이메일 없이 로그인 아이디 'db8485'로만 로그인.
-- email 컬럼(UNIQUE, 형식 제약 없음)을 로그인 아이디 저장에 재사용. 비밀번호는 저장소 밖에서 관리.
INSERT OR IGNORE INTO users (id, email, password_hash, salt, iterations, name, nickname, is_admin, created_at)
VALUES (
  'admin-db8485',
  'db8485',
  '5913262a3409d57ec07bfbbfc118535494b814510a0fbddb32c7a4bf1e05d7cc',
  '0a2c1afc-0827-46c2-ab68-e1ae8813850d',
  15000,
  '관리자',
  '관리자',
  1,
  '2026-08-31T02:26:28.083Z'
);

CREATE TABLE IF NOT EXISTS sessions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  expires_at TEXT NOT NULL,
  created_at TEXT NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions(user_id);

-- ── 카드 ─────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS cards (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  color TEXT DEFAULT '#6366f1',
  billing_day INTEGER NOT NULL DEFAULT 25,   -- 결제일 (1~31)
  closing_day INTEGER NOT NULL DEFAULT 14,   -- 청구 마감일
  benefits TEXT DEFAULT '[]',
  user_id TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL,
  image_url TEXT,  -- 카드 실물 디자인 이미지 URL (migration 013), NULL이면 color 기반 표시로 폴백
  is_debit INTEGER NOT NULL DEFAULT 0,  -- 1 = 체크카드(즉시결제), 청구기간 계산 없이 거래일 그대로 반영(migration 029)
  is_business INTEGER NOT NULL DEFAULT 0  -- 1 = 사업용 카드 (migration 030)
);

CREATE INDEX IF NOT EXISTS idx_cards_user ON cards(user_id);

-- ── 거래 ─────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS transactions (
  id TEXT PRIMARY KEY,
  type TEXT NOT NULL CHECK (type IN ('income', 'expense')),
  category TEXT NOT NULL,
  amount INTEGER NOT NULL,
  memo TEXT DEFAULT '',
  date TEXT NOT NULL,
  merchant TEXT DEFAULT '',
  payment_method TEXT DEFAULT '현금',
  card_id TEXT DEFAULT '',
  user_id TEXT NOT NULL DEFAULT '',
  recurring_id TEXT DEFAULT '',          -- 고정지출/수입 연결 ID
  original_amount INTEGER DEFAULT 0,     -- 할인 전 원래 금액
  discount_amount INTEGER DEFAULT 0,     -- 적용된 할인액
  benefit_id TEXT DEFAULT '',            -- 적용된 카드 혜택 규칙 ID
  cashback_amount INTEGER DEFAULT 0,     -- 적립형(cashback) 혜택 예상 적립액 (정산 계산엔 미포함, migration 011)
  point_discount INTEGER NOT NULL DEFAULT 0,  -- 포인트/할인 수동 사용액(카드 혜택 discount_amount와 별개, migration 033)
  unsettled INTEGER NOT NULL DEFAULT 0,  -- 1 = 비정산(가족 비용 확인용, 정산·예산·잔액·내보내기에서 완전히 제외, migration 021)
  delivery_done INTEGER NOT NULL DEFAULT 0,  -- 1 = 배송완료 체크(배송 탭 전용, migration 025)
  pending_source_payment_method TEXT,    -- 카드정산기 확인 시 원래 결제방법을 기억(되돌리기용, migration 028), NULL이면 미확인
  is_entertainment INTEGER NOT NULL DEFAULT 0,  -- 1 = 거래처 접대성 지출(부가세 매입세액공제 제외 대상, migration 030). is_tax_deductible과 별개 개념
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_transactions_date      ON transactions(date);
CREATE INDEX IF NOT EXISTS idx_transactions_card      ON transactions(card_id);
CREATE INDEX IF NOT EXISTS idx_transactions_user      ON transactions(user_id);
CREATE INDEX IF NOT EXISTS idx_transactions_recurring ON transactions(recurring_id);

-- ── 고정 수입/지출 ────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS recurring_transactions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  name TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('income', 'expense')),
  category TEXT NOT NULL,
  amount INTEGER NOT NULL,
  merchant TEXT DEFAULT '',
  payment_method TEXT DEFAULT '현금',
  card_id TEXT DEFAULT '',
  day_of_month INTEGER NOT NULL,
  start_date TEXT NOT NULL,
  end_date TEXT,
  last_generated_date TEXT,
  active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_recurring_user ON recurring_transactions(user_id);

-- ── 카드 혜택 규칙 ────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS card_benefits (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  card_id TEXT NOT NULL,
  name TEXT NOT NULL,
  category TEXT DEFAULT '',              -- 빈 문자열 = 전체 분류
  merchant_pattern TEXT DEFAULT '',      -- 빈 문자열 = 전체 가맹점
  discount_type TEXT NOT NULL CHECK (discount_type IN ('percent', 'fixed')),
  discount_value REAL NOT NULL,          -- percent: %, fixed: 원
  monthly_cap INTEGER DEFAULT 0,         -- 0 = 월 한도 없음 (benefit_group_id가 있으면 무시되고 그룹 한도 사용)
  min_spend INTEGER DEFAULT 0,           -- 0 = 최소 결제금액 없음
  memo TEXT DEFAULT '',
  benefit_group_id TEXT,                 -- NULL = 개별 한도, 값 있으면 benefit_groups 참조 (migration 011)
  benefit_type TEXT NOT NULL DEFAULT 'discount' CHECK (benefit_type IN ('discount', 'cashback')),  -- migration 011
  active INTEGER NOT NULL DEFAULT 1,     -- 0 = 비활성 (택1 패키지 카드에서 미선택 항목, migration 011)
  created_at TEXT NOT NULL,
  FOREIGN KEY (card_id) REFERENCES cards(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_benefits_card ON card_benefits(card_id);
CREATE INDEX IF NOT EXISTS idx_benefits_user ON card_benefits(user_id);

-- ── 혜택 그룹 (통합 월한도 공유, migration 011) ──────────────────
CREATE TABLE IF NOT EXISTS benefit_groups (
  id TEXT PRIMARY KEY,
  card_id TEXT NOT NULL,
  name TEXT NOT NULL,              -- 예: "LOCA LIKIT 통합한도"
  monthly_cap INTEGER NOT NULL,    -- 그룹 전체가 공유하는 월 한도
  created_at TEXT NOT NULL,
  FOREIGN KEY (card_id) REFERENCES cards(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_benefit_groups_card ON benefit_groups(card_id);

-- ── 예산 ─────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS budgets (
  id TEXT PRIMARY KEY,                   -- UUID (TEXT, migration 006에서 변경됨)
  user_id TEXT NOT NULL,
  category TEXT NOT NULL,               -- '전체' = 해당 달 전체 지출 예산
  monthly_limit INTEGER NOT NULL,
  year_month TEXT,                      -- 'YYYY-MM' 지정 시 해당 월만 적용, NULL = 매월 반복
  active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE(user_id, category, year_month)
);

CREATE INDEX IF NOT EXISTS idx_budgets_user_id ON budgets(user_id);

-- ── 메모장 (하루 여러 건 가능, 카테고리+자유 텍스트) ─────────────
CREATE TABLE IF NOT EXISTS notes (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  date TEXT NOT NULL,              -- 'YYYY-MM-DD'
  category TEXT NOT NULL DEFAULT '일상',
  content TEXT NOT NULL,
  image_key TEXT,                  -- R2 오브젝트 키('notes/{note_id}'), migration 017
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_notes_user_date ON notes(user_id, date);

-- ── 빠른 입력 템플릿(즐겨찾기) ────────────────────────────────
CREATE TABLE IF NOT EXISTS quick_templates (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  label TEXT NOT NULL,        -- 예: "아메리카노"
  type TEXT NOT NULL CHECK (type IN ('income','expense')),
  category TEXT NOT NULL,
  amount INTEGER,              -- NULL = 금액 미지정(적용 시 매번 금액만 새로 입력, migration 015)
  merchant TEXT DEFAULT '',
  payment_method TEXT DEFAULT '현금',
  card_id TEXT DEFAULT '',
  sort_order INTEGER DEFAULT 0,
  created_at TEXT NOT NULL,
  memo TEXT DEFAULT ''         -- migration 016
);

CREATE INDEX IF NOT EXISTS idx_quick_templates_user ON quick_templates(user_id);

-- ── 카드 정산 알림 (Push, migration 014) ───────────────────────
CREATE TABLE IF NOT EXISTS push_subscriptions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  endpoint TEXT NOT NULL,
  p256dh TEXT NOT NULL,
  auth TEXT NOT NULL,
  created_at TEXT NOT NULL,
  UNIQUE(user_id, endpoint)
);

CREATE INDEX IF NOT EXISTS idx_push_subscriptions_user ON push_subscriptions(user_id);

CREATE TABLE IF NOT EXISTS fcm_tokens (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  token TEXT NOT NULL UNIQUE,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_fcm_tokens_user ON fcm_tokens(user_id);

CREATE TABLE IF NOT EXISTS notification_log (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  type TEXT NOT NULL,           -- 'card_settlement' | 'monthly_tax_report'
  reference_id TEXT NOT NULL,   -- card_id ('card_settlement') | 'monthly'('monthly_tax_report')
  year_month TEXT NOT NULL,     -- 어느 청구월 기준인지 (getCardBillingPeriod의 month)
  sent_at TEXT NOT NULL,
  title TEXT NOT NULL DEFAULT '',  -- 실제 발송된 푸시 제목 (migration 031, 인앱 알림함 표시용)
  body TEXT NOT NULL DEFAULT '',   -- 실제 발송된 푸시 본문 (migration 031)
  url TEXT NOT NULL DEFAULT '/',   -- 클릭 시 이동할 딥링크 (migration 031)
  read_at TEXT,                    -- NULL = 안 읽음 (migration 031)
  UNIQUE(user_id, type, reference_id, year_month)  -- 같은 카드, 같은 청구월 중복 발송 방지
);

CREATE INDEX IF NOT EXISTS idx_notification_log_user ON notification_log(user_id, sent_at);

-- ── 거래 분류(카테고리) 오버라이드 (migration 018) ─────────────────
-- 계정별로 저장해 기기 간 동기화(이전엔 localStorage에만 저장돼 기기마다 달랐음)
CREATE TABLE IF NOT EXISTS categories (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('income', 'expense')),
  name TEXT NOT NULL,
  removed_default INTEGER NOT NULL DEFAULT 0,  -- 0 = 사용자가 추가한 커스텀 분류, 1 = 삭제한 기본 분류 표시
  sort_order INTEGER NOT NULL DEFAULT 0,  -- 커스텀 분류끼리의 순서(기본 분류는 항상 앞에 고정, migration 022)
  is_tax_deductible INTEGER NOT NULL DEFAULT 1,  -- 종합소득세 경비 인정 여부, 기본 포함(opt-out, migration 030)
  created_at TEXT NOT NULL,
  UNIQUE(user_id, type, name)
);

CREATE INDEX IF NOT EXISTS idx_categories_user ON categories(user_id);

-- ── 메모 분류 오버라이드 (migration 019) ────────────────────────
-- 거래 분류(categories)와 동일 구조, 메모장은 수입/지출 구분이 없어 타입 없이 단일 목록
CREATE TABLE IF NOT EXISTS note_categories (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  name TEXT NOT NULL,
  removed_default INTEGER NOT NULL DEFAULT 0,  -- 0 = 커스텀 분류, 1 = 삭제한 기본 분류 표시
  sort_order INTEGER NOT NULL DEFAULT 0,  -- 커스텀 분류끼리의 순서(기본 분류는 항상 앞에 고정, migration 022)
  created_at TEXT NOT NULL,
  UNIQUE(user_id, name)
);

CREATE INDEX IF NOT EXISTS idx_note_categories_user ON note_categories(user_id);

-- ── 계정별 단일값 설정 (migration 019) ───────────────────────────
-- 카드 지출 집계 기준(출금일/거래일) 등, 계정당 값 하나뿐인 설정을 위한 범용 key-value.
-- 새 설정이 늘어나도 스키마 변경 없이 API의 허용 key 목록만 늘리면 됨
CREATE TABLE IF NOT EXISTS user_settings (
  user_id TEXT NOT NULL,
  key TEXT NOT NULL,
  value TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  PRIMARY KEY (user_id, key)
);

-- ── 구매처/판매처 관리 목록 (migration 020) ─────────────────────
-- 분류와 달리 기본값 개념이 없음(사용자마다 상호명이 전혀 다름) — 단순 커스텀 목록.
-- /api/merchants/recent(거래 이력 기반 자동완성)와는 별개 기능
CREATE TABLE IF NOT EXISTS merchants (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  name TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,  -- 구매처끼리의 순서 (migration 022)
  created_at TEXT NOT NULL,
  UNIQUE(user_id, name)
);

CREATE INDEX IF NOT EXISTS idx_merchants_user ON merchants(user_id);

-- ── 결제 방법(현금/계좌이체 + 커스텀) 관리 목록 (migration 023) ──────
-- categories와 동일한 구조. type으로 지출/수입을 분리 관리(같은 이름이어도
-- 지출/수입 각자 독립적으로 추가/삭제). 등록된 카드는 이 테이블과 무관(cards 테이블 별도)
CREATE TABLE IF NOT EXISTS payment_methods (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('income', 'expense')),
  name TEXT NOT NULL,
  removed_default INTEGER NOT NULL DEFAULT 0,  -- 0 = 사용자가 추가한 커스텀, 1 = 삭제한 기본 항목 표시
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL,
  UNIQUE(user_id, type, name)
);

CREATE INDEX IF NOT EXISTS idx_payment_methods_user ON payment_methods(user_id);

-- ── 개인화 수익 계산기 선택 목록 (migration 024) ─────────────────
-- 사용자가 선택한 분류 칩과 그 부호(+1/-1)를 저장. 선택 안 함 상태는
-- 행이 아예 없는 것으로 표현(기본값 개념 없음)
CREATE TABLE IF NOT EXISTS calc_selections (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('income', 'expense')),
  category TEXT NOT NULL,
  sign INTEGER NOT NULL CHECK (sign IN (1, -1)),
  created_at TEXT NOT NULL,
  UNIQUE(user_id, type, category)
);

CREATE INDEX IF NOT EXISTS idx_calc_selections_user ON calc_selections(user_id);

-- ── 배송 탭 전용 분류 제외 선택 (migration 025) ───────────────────
-- 지출계산기(calc_selections)와는 완전히 독립된 상태. exclude 전용이라
-- sign/type 개념 없이 "제외된 분류명"만 저장(기본은 전체 포함)
CREATE TABLE IF NOT EXISTS delivery_excluded_categories (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  category TEXT NOT NULL,
  created_at TEXT NOT NULL,
  UNIQUE(user_id, category)
);

CREATE INDEX IF NOT EXISTS idx_delivery_excluded_categories_user ON delivery_excluded_categories(user_id);

-- ── 카드 정산기 전용 소스 결제방법 선택 (migration 026, 027에서 분류→결제방법으로 rename) ──
-- 카드매출(정산 대기)로 추적할 수입 결제방법(옵트인, 기본 전체 미선택). 예: "예정"
-- 배송 탭(delivery_excluded_categories)과 완전히 독립된 상태. 체크 시
-- 바뀔 목표 결제방법은 계정당 값 하나뿐이라 user_settings 테이블 재사용
-- (cardSettlementTargetPaymentMethod 키, 스키마 변경 불필요)
CREATE TABLE IF NOT EXISTS card_settlement_source_payment_methods (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  payment_method TEXT NOT NULL,
  created_at TEXT NOT NULL,
  UNIQUE(user_id, payment_method)
);

CREATE INDEX IF NOT EXISTS idx_card_settlement_source_payment_methods_user ON card_settlement_source_payment_methods(user_id);

-- ── 1인 사업자 세금 계산 (migration 030) ────────────────────────
-- business_type/has_yellow_umbrella는 지금 UI에서 아직 입력받지 않는 향후 확장용 컬럼
CREATE TABLE IF NOT EXISTS user_tax_settings (
  user_id TEXT PRIMARY KEY,
  tax_type TEXT NOT NULL CHECK (tax_type IN ('general','simplified','freelance_3_3')),
  business_type TEXT,
  -- 간이과세자 업종별 부가가치율(%, 예: 20 = 20%). 국세청 고시표를 임의로 채우지
  -- 말 것 — tax_type='simplified' 선택 시 사용자가 본인 업종 부가율을 직접 입력.
  -- 모르면 NULL로 두고 "정확한 값은 홈택스에서 확인 후 입력" 안내(임의 추정치 금지)
  simplified_vat_rate REAL,
  has_yellow_umbrella INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL
);

-- 세율/누진공제 — 매년 바뀔 수 있으므로 코드가 아닌 이 테이블에서 조회.
-- 매년 5월 국세청 고시 확인 후 새 연도 row 추가. 기존 연도 row는 절대 수정하지
-- 말 것(과거 귀속연도 재계산 방지)
CREATE TABLE IF NOT EXISTS tax_brackets_config (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  year INTEGER NOT NULL,
  min_amount INTEGER NOT NULL,
  max_amount INTEGER,              -- NULL = 상한 없음(최고 구간)
  rate REAL NOT NULL,
  deduction INTEGER NOT NULL,      -- 누진공제액
  local_tax_rate REAL NOT NULL DEFAULT 0.1,
  UNIQUE(year, min_amount)
);

-- 2026년 귀속 8단계 기준 시드 데이터
INSERT OR IGNORE INTO tax_brackets_config (year, min_amount, max_amount, rate, deduction) VALUES
  (2026, 0, 14000000, 0.06, 0),
  (2026, 14000000, 50000000, 0.15, 1260000),
  (2026, 50000000, 88000000, 0.24, 5760000),
  (2026, 88000000, 150000000, 0.35, 15440000),
  (2026, 150000000, 300000000, 0.38, 19940000),
  (2026, 300000000, 500000000, 0.40, 25940000),
  (2026, 500000000, 1000000000, 0.42, 35940000),
  (2026, 1000000000, NULL, 0.45, 65940000);

-- ── 공지/문의(Q&A) 게시판 (migration 032) ──────────────────────
-- 계정별 데이터가 아니라 전 사용자 공용. type 으로 공지/문의를 한 테이블에서 관리.
--   notice : 관리자만 작성, 모두 공개, is_pinned 로 상단 고정
--   qna    : 로그인 사용자 누구나 작성, is_private=1 이면 작성자+관리자만 열람,
--            answer 는 관리자 단일 답변(NULL = 미답변)
CREATE TABLE IF NOT EXISTS board_posts (
  id          TEXT PRIMARY KEY,
  type        TEXT NOT NULL CHECK (type IN ('notice', 'qna')),
  user_id     TEXT NOT NULL,               -- 작성자(공지는 관리자 user_id)
  author_name TEXT NOT NULL,               -- 표시용 닉네임 스냅샷(작성 시점)
  title       TEXT NOT NULL,
  content     TEXT NOT NULL,
  is_private  INTEGER NOT NULL DEFAULT 0,  -- qna 전용: 1 = 작성자+관리자만
  is_pinned   INTEGER NOT NULL DEFAULT 0,  -- notice 전용: 1 = 목록 상단 고정
  answer      TEXT,                        -- qna 관리자 답변, NULL = 미답변
  answered_at TEXT,
  created_at  TEXT NOT NULL,
  updated_at  TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_board_posts_type ON board_posts(type, is_pinned DESC, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_board_posts_user ON board_posts(user_id);
