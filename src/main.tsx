import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import ConfirmDialog from './components/ConfirmDialog.tsx'
import InstallPrompt from './components/InstallPrompt.tsx'
import AppLock from './components/AppLock.tsx'
import AppUpdateBanner from './components/AppUpdateBanner.tsx'
import Toast from './components/Toast.tsx'
import { AuthProvider } from './contexts/AuthContext.tsx'
import { ConfirmProvider } from './contexts/ConfirmContext.tsx'
import { ThemeProvider } from './contexts/ThemeContext.tsx'
import { ToastProvider } from './contexts/ToastContext.tsx'
import { initNative, isNative } from './lib/native.ts'

// 앱(Capacitor)은 OTA로 화면을 교체하므로 서비스워커 캐시가 끼면 옛 화면이 남을 수 있어 웹에서만 등록
if (!isNative) {
  void import('virtual:pwa-register').then(({ registerSW }) => registerSW({ immediate: true }))
}

void initNative().finally(() => createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <ToastProvider>
        <ConfirmProvider>
          <AuthProvider>
            <App />
            <AppLock />
          </AuthProvider>
          <Toast />
          <InstallPrompt />
          <AppUpdateBanner />
          <ConfirmDialog />
        </ConfirmProvider>
      </ToastProvider>
    </ThemeProvider>
  </StrictMode>,
))
