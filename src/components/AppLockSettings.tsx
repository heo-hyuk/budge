import { useEffect, useState } from 'react'
import Card from './ui/Card'
import { useToast } from '../contexts/ToastContext'
import { isAppLockEnabled, isBiometricAvailable, setAppLockEnabled, verifyBiometric } from '../lib/appLock'

/** 마이페이지 — 앱 잠금(지문/얼굴) 토글. 앱에서만 렌더링 */
function AppLockSettings() {
  const { showToast } = useToast()
  const [available, setAvailable] = useState(true)
  const [enabled, setEnabled] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    void Promise.all([isBiometricAvailable(), isAppLockEnabled()])
      .then(([a, e]) => { setAvailable(a); setEnabled(e) })
      .finally(() => setLoading(false))
  }, [])

  async function handleToggle() {
    // 켜기 전에 한 번 인증해 봐야 잠금 후 못 여는 상황을 막을 수 있음
    if (!enabled && !(await verifyBiometric())) return
    await setAppLockEnabled(!enabled)
    setEnabled(!enabled)
    showToast(enabled ? '앱 잠금을 껐습니다' : '앱 잠금을 켰습니다')
  }

  return (
    <Card>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">앱 잠금</p>
          <p className="mt-0.5 text-xs text-neutral-400 dark:text-neutral-500">
            앱을 열 때 지문 또는 얼굴 인증을 요구해요
          </p>
        </div>
        {available && (
          <button
            type="button"
            onClick={() => void handleToggle()}
            disabled={loading}
            className={`min-h-8 shrink-0 rounded-lg px-3 text-sm font-semibold transition-colors disabled:opacity-50 ${
              enabled
                ? 'bg-coral-50 dark:bg-coral-900/30 text-coral-800 dark:text-coral-200 hover:bg-coral-100 dark:hover:bg-coral-900/50'
                : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-500 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-700'
            }`}
          >
            {loading ? '확인 중...' : enabled ? '켜짐' : '꺼짐'}
          </button>
        )}
      </div>
      {!available && !loading && (
        <p className="mt-3 text-xs text-neutral-400 dark:text-neutral-500">
          기기 설정에서 지문 또는 얼굴을 먼저 등록해주세요
        </p>
      )}
    </Card>
  )
}

export default AppLockSettings
