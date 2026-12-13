import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

// OTA 번들 버전 — 빌드마다 달라야 앱이 새 화면을 감지함 (semver 형식: 플러그인 요구사항)
const stamp = new Date().toISOString().replace(/\D/g, '')
// 각 자리를 32비트 정수 범위 안에 두기 위해 날짜/시각을 나눔 (안드로이드 쪽 semver 파싱)
const APP_VERSION = `1.${stamp.slice(0, 8)}.${Number(stamp.slice(8, 14))}`

// https://vite.dev/config/
export default defineConfig({
  define: {
    __APP_VERSION__: JSON.stringify(APP_VERSION),
  },
  plugins: [
    react(),
    // OTA 번들 생성 스크립트(scripts/make-ota-bundle.mjs)가 같은 버전을 쓰도록 파일로 남김
    {
      name: 'emit-app-version',
      generateBundle() {
        this.emitFile({ type: 'asset', fileName: 'app-version.json', source: JSON.stringify({ version: APP_VERSION }) })
      },
    },
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      // publicDir:false라 플러그인이 public/에서 매니페스트·아이콘을 자동으로 못 읽어옴
      // (아래 publicDir 주석 참고) — manifest.json은 직접 작성해 public/에 두고
      // package.json build 스크립트의 cp 단계로 복사, 여기서는 서비스워커 생성만 담당
      manifest: false,
      // 등록은 main.tsx에서 웹일 때만 직접 수행 (앱은 OTA와 충돌 방지로 서비스워커 미사용)
      injectRegister: null,
      // push/notificationclick 핸들러(카드 정산 알림)를 넣으려면 커스텀 SW 소스가
      // 필요해 generateSW 대신 injectManifest로 전환 — 프리캐시/라우팅 규칙은
      // src/sw.ts에 직접 작성(이전 generateSW 설정과 동일한 동작 유지)
      strategies: 'injectManifest',
      srcDir: 'src',
      filename: 'sw.ts',
      injectManifest: {
        globPatterns: ['**/*.{js,css,html,svg,png,ico,woff,woff2}'],
      },
    }),
  ],
  // WSL2 DrvFs(/mnt/c) 위에서 Node의 fs.copyFileSync가 EPERM으로 실패해
  // (copy_file_range 미지원) public/ 자동 복사가 깨짐 — 직접 끄고
  // package.json build 스크립트에서 셸 cp로 대신 복사함
  publicDir: false,
})
