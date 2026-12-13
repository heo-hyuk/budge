/// <reference types="@cloudflare/workers-types" />

interface Env { DB: D1Database }

/** POST /api/push/fcm-register — 앱 FCM 토큰 저장 (같은 기기 토큰이면 현재 로그인 계정으로 갱신) */
export const onRequestPost: PagesFunction<Env> = async ({ request, env, data }) => {
  const userId = (data as { userId: string }).userId
  const { token } = await request.json() as { token?: string }

  if (!token || token.length > 4096) {
    return Response.json({ error: '알림 토큰이 올바르지 않습니다' }, { status: 400 })
  }

  await env.DB.prepare(`
    INSERT INTO fcm_tokens (id, user_id, token, created_at) VALUES (?, ?, ?, ?)
    ON CONFLICT(token) DO UPDATE SET user_id = excluded.user_id
  `).bind(crypto.randomUUID(), userId, token, new Date().toISOString()).run()

  return Response.json({ ok: true })
}
