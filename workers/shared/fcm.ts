// 안드로이드 앱 푸시 — FCM HTTP v1 발송 (card-settlement-notifier, monthly-tax-reporter 공용)
// Firebase 서비스계정 키로 JWT(RS256)를 서명해 OAuth 액세스 토큰을 받은 뒤 발송한다.
// 시크릿이 등록되지 않았으면 FCM 발송만 조용히 건너뜀 (웹푸시는 그대로 동작)

export interface FcmEnv {
  DB: D1Database
  FCM_PROJECT_ID?: string
  FCM_CLIENT_EMAIL?: string
  FCM_PRIVATE_KEY?: string
}

interface FcmTokenRow {
  id: string
  token: string
}

const b64url = (data: ArrayBuffer | string) => {
  const bytes = typeof data === 'string' ? new TextEncoder().encode(data) : new Uint8Array(data)
  let bin = ''
  for (const b of bytes) bin += String.fromCharCode(b)
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

async function importPrivateKey(pem: string): Promise<CryptoKey> {
  // wrangler secret에 넣을 때 줄바꿈이 "\n" 문자열로 들어오는 경우가 많아 복원
  const body = pem.replace(/\\n/g, '\n').replace(/-----[^-]+-----/g, '').replace(/\s+/g, '')
  const der = Uint8Array.from(atob(body), (c) => c.charCodeAt(0))
  return crypto.subtle.importKey('pkcs8', der, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['sign'])
}

async function getAccessToken(env: Required<Omit<FcmEnv, 'DB'>>): Promise<string> {
  const now = Math.floor(Date.now() / 1000)
  const header = b64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }))
  const claims = b64url(JSON.stringify({
    iss: env.FCM_CLIENT_EMAIL,
    scope: 'https://www.googleapis.com/auth/firebase.messaging',
    aud: 'https://oauth2.googleapis.com/token',
    iat: now,
    exp: now + 3600,
  }))
  const key = await importPrivateKey(env.FCM_PRIVATE_KEY)
  const sig = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', key, new TextEncoder().encode(`${header}.${claims}`))
  const jwt = `${header}.${claims}.${b64url(sig)}`

  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: jwt }),
  })
  if (!res.ok) throw new Error(`FCM OAuth 실패 ${res.status}: ${await res.text()}`)
  return ((await res.json()) as { access_token: string }).access_token
}

// 크론 1회 실행 동안 액세스 토큰 재사용 (1시간 유효)
let cachedToken: { value: string; exp: number } | null = null

async function accessToken(env: Required<Omit<FcmEnv, 'DB'>>): Promise<string> {
  if (cachedToken && cachedToken.exp > Date.now()) return cachedToken.value
  const value = await getAccessToken(env)
  cachedToken = { value, exp: Date.now() + 50 * 60 * 1000 }
  return value
}

/** 해당 사용자의 모든 앱 기기로 알림 발송, 만료된 토큰은 정리 */
export async function sendFcmToUser(env: FcmEnv, userId: string, msg: { title: string; body: string; url: string }): Promise<void> {
  const { FCM_PROJECT_ID, FCM_CLIENT_EMAIL, FCM_PRIVATE_KEY } = env
  if (!FCM_PROJECT_ID || !FCM_CLIENT_EMAIL || !FCM_PRIVATE_KEY) return

  const rows = (await env.DB.prepare('SELECT id, token FROM fcm_tokens WHERE user_id = ?').bind(userId).all<FcmTokenRow>()).results ?? []
  if (rows.length === 0) return

  let bearer: string
  try {
    bearer = await accessToken({ FCM_PROJECT_ID, FCM_CLIENT_EMAIL, FCM_PRIVATE_KEY })
  } catch (err) {
    console.error(err)
    return
  }

  for (const row of rows) {
    try {
      const res = await fetch(`https://fcm.googleapis.com/v1/projects/${FCM_PROJECT_ID}/messages:send`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${bearer}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: {
            token: row.token,
            notification: { title: msg.title, body: msg.body },
            data: { url: msg.url },
            android: {
              priority: 'high',
              ttl: '86400s',
              notification: { icon: 'ic_stat_notify', color: '#FD6D5D' },
            },
          },
        }),
      })
      if (res.ok) continue
      const text = await res.text()
      // 앱 삭제·토큰 갱신으로 무효가 된 토큰 → 정리
      if (res.status === 404 || text.includes('UNREGISTERED') || text.includes('registration-token-not-registered')) {
        await env.DB.prepare('DELETE FROM fcm_tokens WHERE id = ?').bind(row.id).run()
      } else {
        console.error('fcm send failed', res.status, text)
      }
    } catch (err) {
      console.error('fcm send error', err)
    }
  }
}
