import { useCallback, useEffect, useRef, useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { isNative } from '../lib/native'
import { isAppLockEnabled, setAppLockEnabled, verifyBiometric } from '../lib/appLock'

// 공유 시트·파일 선택 등으로 잠깐 나갔다 오는 경우까지 매번 잠그면 번거로워 유예 시간을 둠
const RELOCK_AFTER_MS = 60_000

/** 앱 잠금 오버레이 — 마이페이지에서 켠 경우에만 앱 시작/복귀 시 지문·얼굴 인증 요구 */
function AppLock() {
  const { user, logout } = useAuth()
  const [locked, setLocked] = useState(false)
  const [verifying, setVerifying] = useState(false)
  const hiddenAt = useRef<number | null>(null)

  const unlock = useCallback(async () => {
    setVerifying(true)
    const ok = await verifyBiometric()
    setVerifying(false)
    if (ok) setLocked(false)
  }, [])

  // 앱 시작 시 잠금
  useEffect(() => {
    if (!isNative || !user) return
    void isAppLockEnabled().then((on) => {
      if (on) setLocked(true)
    })
  }, [user])

  // 백그라운드에 일정 시간 이상 있다가 돌아오면 다시 잠금
  useEffect(() => {
    if (!isNative || !user) return
    let remove: (() => void) | undefined
    void import('@capacitor/app').then(({ App }) =>
      App.addListener('appStateChange', async ({ isActive }) => {
        if (!isActive) {
          hiddenAt.current = Date.now()
          return
        }
        const away = hiddenAt.current ? Date.now() - hiddenAt.current : 0
        hiddenAt.current = null
        if (away >= RELOCK_AFTER_MS && (await isAppLockEnabled())) setLocked(true)
      }).then((h) => { remove = () => void h.remove() }),
    )
    return () => remove?.()
  }, [user])

  // 잠금 화면이 뜨면 바로 인증 창 띄움
  useEffect(() => {
    if (locked) void unlock()
  }, [locked, unlock])

  if (!locked) return null

  // 생체정보가 바뀌어 인증이 계속 실패하는 경우를 위한 탈출구 — 비밀번호로 다시 로그인
  async function handleLogout() {
    await setAppLockEnabled(false)
    await logout()
    setLocked(false)
  }

  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-6 bg-white dark:bg-neutral-950">
      <img src="/icons/icon-192.png" alt="" className="h-20 w-20" />
      <p className="text-base font-semibold text-neutral-900 dark:text-neutral-100">앱이 잠겨 있어요</p>
      <button
        type="button"
        onClick={() => void unlock()}
        disabled={verifying}
        className="min-h-11 rounded-xl bg-coral-400 px-6 text-base font-bold text-white hover:bg-coral-600 active:bg-coral-800 disabled:opacity-50"
      >
        {verifying ? '인증 중...' : '잠금 해제'}
      </button>
      <button
        type="button"
        onClick={() => void handleLogout()}
        className="text-sm text-neutral-400 underline dark:text-neutral-500"
      >
        로그아웃 후 비밀번호로 로그인
      </button>
    </div>
  )
}

export default AppLock
