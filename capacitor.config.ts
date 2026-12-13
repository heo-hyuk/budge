import type { CapacitorConfig } from '@capacitor/cli'

const config: CapacitorConfig = {
  appId: 'com.tungjang.app',
  appName: '텅~ 장',
  webDir: 'dist',
  // hostname/scheme은 서버 CORS 허용 origin(https://localhost)과 반드시 일치해야 함
  // (functions/api/_middleware.ts APP_ORIGINS)
  server: {
    androidScheme: 'https',
    hostname: 'localhost',
  },
  plugins: {
    PushNotifications: {
      // 앱이 켜져 있을 때도 시스템 알림으로 표시
      presentationOptions: ['badge', 'sound', 'alert'],
    },
    CapacitorUpdater: {
      // 업데이트 확인/적용은 src/lib/native.ts에서 직접 수행 (자체 호스팅, Capgo 클라우드 미사용)
      autoUpdate: false,
      statsUrl: '',
      channelUrl: '',
      updateUrl: '',
    },
  },
}

export default config
