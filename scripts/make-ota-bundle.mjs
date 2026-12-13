// 빌드된 dist/를 안드로이드 앱 OTA 번들(zip)로 묶고 latest.json을 만든다.
// Cloudflare Pages에 dist/와 함께 배포되므로 git push 한 번으로 웹과 앱 화면이 같이 갱신됨
import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import { zipSync } from 'fflate'

const DIST = 'dist'
const OUT_DIR = join(DIST, 'app-update')
const API_ORIGIN = 'https://budget-3wb.pages.dev'

const { version } = JSON.parse(readFileSync(join(DIST, 'app-version.json'), 'utf8'))
const { minNativeBuild, latestNativeBuild } = JSON.parse(readFileSync('ota.config.json', 'utf8'))

// 앱에서는 서비스워커를 쓰지 않고, 웹 전용 파일(sitemap 등)은 번들 크기만 늘려 제외
const EXCLUDE = [/^app-update\//, /^sw\.js/, /^workbox-/, /^registerSW\.js$/, /^sitemap\.xml$/, /^robots\.txt$/, /^_headers$/, /^_redirects$/]

const files = {}
function walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name)
    const rel = relative(DIST, full).split('\\').join('/')
    if (EXCLUDE.some((re) => re.test(rel))) continue
    if (statSync(full).isDirectory()) walk(full)
    else files[rel] = readFileSync(full)
  }
}
walk(DIST)

mkdirSync(OUT_DIR, { recursive: true })
const zipName = `bundle-${version}.zip`
writeFileSync(join(OUT_DIR, zipName), zipSync(files, { level: 9 }))
writeFileSync(
  join(OUT_DIR, 'latest.json'),
  JSON.stringify({ version, url: `${API_ORIGIN}/app-update/${zipName}`, minNativeBuild, latestNativeBuild }, null, 2),
)
console.log(`[ota] ${zipName} (${Object.keys(files).length} files), minNativeBuild=${minNativeBuild}`)
