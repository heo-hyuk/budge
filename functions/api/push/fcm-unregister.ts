/// <reference types="@cloudflare/workers-types" />

interface Env { DB: D1Database }

/** POST /api/push/fcm-unregister — 본인 계정에 등록된 토큰만 삭제 */
export const onRequestPost: PagesFunction<Env> = async ({ request, env, data }) => {
  const userId = (data as { userId: string }).userId
  const { token } = await request.json() as { token?: string }
  if (!token) return Response.json({ error: '알림 토큰이 없습니다' }, { status: 400 })

  await env.DB.prepare('DELETE FROM fcm_tokens WHERE token = ? AND user_id = ?').bind(token, userId).run()
  return Response.json({ ok: true })
}
