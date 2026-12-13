/// <reference types="@cloudflare/workers-types" />
import { getSessionId } from '../lib/auth'

interface Env { DB: D1Database }

// 안드로이드 앱(Capacitor)은 내장 화면이 https://localhost origin에서 떠서
// API 호출이 cross-origin이 됨 — 이 origin만 허용 (웹은 same-origin이라 영향 없음)
const APP_ORIGINS = new Set(['https://localhost'])

const CORS = {
  'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-App-Client',
  'Access-Control-Max-Age': '86400',
}

function corsHeaders(request: Request): Record<string, string> {
  const origin = request.headers.get('Origin')
  if (!origin || !APP_ORIGINS.has(origin)) return CORS
  return { ...CORS, 'Access-Control-Allow-Origin': origin, Vary: 'Origin' }
}

export const onRequest: PagesFunction<Env> = async (context) => {
  const res = await handle(context)
  const extra = corsHeaders(context.request)
  if (!extra['Access-Control-Allow-Origin']) return res
  // next()가 돌려준 응답 헤더는 불변일 수 있어 복사본에 CORS 헤더를 붙임
  const out = new Response(res.body, res)
  for (const [k, v] of Object.entries(extra)) out.headers.set(k, v)
  return out
}

async function handle(context: EventContext<Env, string, Record<string, unknown>>): Promise<Response> {
  const { request, env, next } = context
  const url = new URL(request.url)

  // OPTIONS preflight — 모든 경로에서 허용
  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: CORS })
  }

  // /api/auth/* 경로는 인증 없이 통과
  if (url.pathname.startsWith('/api/auth')) {
    return next()
  }

  // 앱의 <img>는 Authorization 헤더를 못 붙여서 노트 이미지 GET만 ?token= 허용
  const queryToken = request.method === 'GET' && url.pathname.startsWith('/api/notes/image/')
    ? url.searchParams.get('token')
    : null
  const sessionId = getSessionId(request) ?? queryToken

  if (!sessionId) return unauthorized()

  const session = await env.DB.prepare(
    "SELECT user_id FROM sessions WHERE id = ? AND expires_at > ?"
  ).bind(sessionId, new Date().toISOString()).first<{ user_id: string }>()

  if (!session) return unauthorized()

  // user_id를 다음 핸들러로 전달
  context.data.userId = session.user_id
  return next()
}

function unauthorized() {
  return new Response(JSON.stringify({ error: 'Unauthorized' }), {
    status: 401,
    headers: { ...CORS, 'Content-Type': 'application/json' },
  })
}
