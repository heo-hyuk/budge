import { Capacitor } from '@capacitor/core'

/** 안드로이드 앱(Capacitor) 안에서 실행 중인지 — 웹 브라우저면 false */
export const isNative = Capacitor.isNativePlatform()

// 앱은 내장 화면(https://localhost)에서 뜨기 때문에 API는 실서버 절대 주소로 호출해야 함
export const API_ORIGIN = 'https://budget-3wb.pages.dev'

const TOKEN_KEY = 'session_token'
let sessionToken: string | null = null

/** `/api/...` 상대 경로를 앱에서는 실서버 절대 URL로 변환 (웹은 그대로) */
export function apiUrl(path: string): string {
  return isNative && path.startsWith('/api/') ? API_ORIGIN + path : path
}

/** `<img>`처럼 헤더를 못 붙이는 요청용 — 앱이면 세션 토큰을 쿼리로 덧붙임 */
export function authedAssetUrl(path: string): string {
  if (!isNative || !sessionToken) return path
  return `${apiUrl(path)}${path.includes('?') ? '&' : '?'}token=${encodeURIComponent(sessionToken)}`
}

export async function saveSessionToken(token: string | undefined): Promise<void> {
  if (!isNative || !token) return
  sessionToken = token
  const { Preferences } = await import('@capacitor/preferences')
  await Preferences.set({ key: TOKEN_KEY, value: token })
}

export async function clearSessionToken(): Promise<void> {
  if (!isNative) return
  sessionToken = null
  const { Preferences } = await import('@capacitor/preferences')
  await Preferences.remove({ key: TOKEN_KEY })
}

/**
 * 기존 코드의 fetch('/api/...') 호출을 건드리지 않도록 전역 fetch를 감쌈 —
 * 앱에서는 쿠키를 못 쓰므로 절대 URL + Bearer 토큰으로 바꿔 보냄
 */
function patchFetch() {
  const original = window.fetch.bind(window)
  window.fetch = (input: RequestInfo | URL, init?: RequestInit) => {
    if (typeof input !== 'string' || !input.startsWith('/api/')) return original(input, init)
    const headers = new Headers(init?.headers)
    headers.set('X-App-Client', 'android')
    if (sessionToken) headers.set('Authorization', `Bearer ${sessionToken}`)
    return original(API_ORIGIN + input, { ...init, headers })
  }
}

/** 하드웨어 뒤로가기 — 이전 화면이 있으면 뒤로, 없으면 앱 종료 */
async function setupBackButton() {
  const { App } = await import('@capacitor/app')
  App.addListener('backButton', ({ canGoBack }) => {
    if (canGoBack) window.history.back()
    else App.exitApp()
  })
}

interface LatestBundle {
  version: string
  url: string
  minNativeBuild: number
}

/**
 * OTA 화면 업데이트 — 서버의 latest.json 버전이 지금 실행 중인 화면과 다르면
 * 번들을 받아 두고 다음 실행(또는 백그라운드 전환) 때 적용
 * 네이티브 코드가 바뀐 번들은 minNativeBuild로 막아 구버전 앱에 적용되지 않게 함
 */
async function checkForUpdate() {
  const { CapacitorUpdater } = await import('@capgo/capacitor-updater')
  const { App } = await import('@capacitor/app')
  try {
    const res = await fetch(`${API_ORIGIN}/app-update/latest.json?t=${Date.now()}`, { cache: 'no-store' })
    if (!res.ok) return
    const latest = (await res.json()) as LatestBundle
    if (latest.version === __APP_VERSION__) return

    const info = await App.getInfo()
    if (Number(info.build) < latest.minNativeBuild) return

    const bundle = await CapacitorUpdater.download({ url: latest.url, version: latest.version })
    await CapacitorUpdater.next({ id: bundle.id })
  } catch (err) {
    console.warn('[ota] 업데이트 확인 실패', err)
  }
}

/** 앱 시작 시 1회 — 렌더링 전에 토큰을 불러와야 첫 /api/auth/me 요청이 로그인 상태로 나감 */
export async function initNative(): Promise<void> {
  if (!isNative) return
  const { Preferences } = await import('@capacitor/preferences')
  sessionToken = (await Preferences.get({ key: TOKEN_KEY })).value
  patchFetch()
  void setupBackButton()

  // 이 호출이 일정 시간 내 없으면 플러그인이 새 번들을 실패로 보고 이전 번들로 롤백함
  const { CapacitorUpdater } = await import('@capgo/capacitor-updater')
  await CapacitorUpdater.notifyAppReady()
  void checkForUpdate()
}
