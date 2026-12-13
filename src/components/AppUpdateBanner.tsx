import { useEffect, useState } from 'react'
import { getPendingNativeUpdate, NATIVE_UPDATE_EVENT, PLAY_STORE_URL, type NativeUpdateState } from '../lib/native'

/** 스토어에 새 앱 버전이 있을 때 하단 배너 — 'required'면 닫기 불가 (새 화면 업데이트를 못 받는 상태) */
function AppUpdateBanner() {
  const [state, setState] = useState<NativeUpdateState | null>(getPendingNativeUpdate)
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    const onUpdate = (e: Event) => setState((e as CustomEvent<NativeUpdateState>).detail)
    window.addEventListener(NATIVE_UPDATE_EVENT, onUpdate)
    return () => window.removeEventListener(NATIVE_UPDATE_EVENT, onUpdate)
  }, [])

  if (!state || (state === 'optional' && dismissed)) return null

  return (
    <div className="fixed inset-x-3 bottom-20 z-50 flex items-center gap-3 rounded-xl bg-neutral-900 px-4 py-3 text-white shadow-lg dark:bg-neutral-100 dark:text-neutral-900">
      <p className="flex-1 text-sm">
        {state === 'required' ? '계속 사용하려면 앱을 업데이트해주세요' : '새 버전이 나왔어요'}
      </p>
      {/* 앱 밖 주소로 이동하면 Capacitor가 플레이 스토어 앱/브라우저로 넘겨 줌 */}
      <button
        type="button"
        onClick={() => { window.location.href = PLAY_STORE_URL }}
        className="shrink-0 rounded-lg bg-coral-400 px-3 py-1.5 text-sm font-bold text-white"
      >
        업데이트
      </button>
      {state === 'optional' && (
        <button type="button" onClick={() => setDismissed(true)} className="shrink-0 text-sm opacity-60" aria-label="닫기">
          ✕
        </button>
      )}
    </div>
  )
}

export default AppUpdateBanner
