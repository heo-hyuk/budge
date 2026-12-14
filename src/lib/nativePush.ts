import { isNative } from './native'

// 앱(FCM) 푸시 — 웹푸시(push.ts)와 같은 "카드 정산 알림" 토글을 공유함
const TOKEN_KEY = 'fcm_token'

// 플러그인 프록시는 thenable(then 접근 시 네이티브 호출로 취급)이라 async 함수에서 그대로 반환하면
// Promise가 영원히 안 끝남 → 모듈 객체째 반환하고 호출부에서 꺼내 씀
async function plugin() {
  return import('@capacitor/push-notifications')
}

async function storedToken(): Promise<string | null> {
  const { Preferences } = await import('@capacitor/preferences')
  return (await Preferences.get({ key: TOKEN_KEY })).value
}

export async function isNativePushEnabled(): Promise<boolean> {
  return !!(await storedToken())
}

/** FCM 토큰 발급 — register() 결과는 이벤트로만 와서 Promise로 감쌈 */
async function obtainToken(): Promise<string> {
  const { PushNotifications } = await plugin()
  return new Promise<string>((resolve, reject) => {
    const handles: Array<Promise<{ remove: () => Promise<void> }>> = []
    const cleanup = () => handles.forEach((h) => void h.then((x) => x.remove()))
    handles.push(PushNotifications.addListener('registration', (t) => { cleanup(); resolve(t.value) }))
    handles.push(PushNotifications.addListener('registrationError', (e) => { cleanup(); reject(new Error(e.error)) }))
    void PushNotifications.register().catch((e: unknown) => { cleanup(); reject(e) })
  })
}

export async function enableNativePush(): Promise<void> {
  const { PushNotifications } = await plugin()
  let perm = await PushNotifications.checkPermissions()
  if (perm.receive === 'prompt' || perm.receive === 'prompt-with-rationale') {
    perm = await PushNotifications.requestPermissions()
  }
  if (perm.receive !== 'granted') throw new Error('휴대폰 설정에서 텅~ 장 알림을 허용해주세요')

  const token = await obtainToken()
  const res = await fetch('/api/push/fcm-register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ token }),
  })
  if (!res.ok) throw new Error('알림 등록에 실패했습니다')
  const { Preferences } = await import('@capacitor/preferences')
  await Preferences.set({ key: TOKEN_KEY, value: token })
}

/** 서버에서 토큰 삭제 + 기기 등록 해제 (로그아웃 시에도 호출 — 다음 로그인 계정에 알림이 새지 않게) */
export async function disableNativePush(): Promise<void> {
  if (!isNative) return
  const token = await storedToken()
  if (!token) return
  await fetch('/api/push/fcm-unregister', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ token }),
  }).catch(() => {})
  const { Preferences } = await import('@capacitor/preferences')
  await Preferences.remove({ key: TOKEN_KEY })
  await (await plugin()).PushNotifications.unregister().catch(() => {})
}

/** 알림을 눌러 앱이 열리면 알림에 담긴 화면(url)으로 이동 */
export async function setupNativePushTap(): Promise<void> {
  const { PushNotifications } = await plugin()
  await PushNotifications.addListener('pushNotificationActionPerformed', ({ notification }) => {
    const url = (notification.data as { url?: string } | undefined)?.url
    if (url && url.startsWith('/')) window.location.href = url
  })
}
