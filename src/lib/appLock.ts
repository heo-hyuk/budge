import { isNative } from './native'

const LOCK_KEY = 'app_lock_enabled'

/** 기기에 지문/얼굴이 등록돼 있어 앱 잠금을 켤 수 있는지 */
export async function isBiometricAvailable(): Promise<boolean> {
  if (!isNative) return false
  try {
    const { NativeBiometric } = await import('@capgo/capacitor-native-biometric')
    // 안드로이드 인증 창은 기기 PIN 대체를 못 띄우므로 생체 인증 자체가 가능해야 함
    const res = await NativeBiometric.isAvailable({ useFallback: false })
    return res.isAvailable
  } catch {
    return false
  }
}

export async function verifyBiometric(): Promise<boolean> {
  try {
    const { NativeBiometric } = await import('@capgo/capacitor-native-biometric')
    await NativeBiometric.verifyIdentity({
      title: '텅~ 장 잠금 해제',
      subtitle: '지문 또는 얼굴로 인증해주세요',
      negativeButtonText: '취소',
    })
    return true
  } catch {
    return false
  }
}

export async function isAppLockEnabled(): Promise<boolean> {
  if (!isNative) return false
  const { Preferences } = await import('@capacitor/preferences')
  return (await Preferences.get({ key: LOCK_KEY })).value === '1'
}

export async function setAppLockEnabled(on: boolean): Promise<void> {
  const { Preferences } = await import('@capacitor/preferences')
  if (on) await Preferences.set({ key: LOCK_KEY, value: '1' })
  else await Preferences.remove({ key: LOCK_KEY })
}
