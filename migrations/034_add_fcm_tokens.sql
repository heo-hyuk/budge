-- 안드로이드 앱(FCM) 푸시 토큰 — 웹푸시(push_subscriptions)와 별도 보관
-- 토큰은 기기당 고유라 다른 계정으로 다시 로그인하면 user_id만 갈아끼움
CREATE TABLE IF NOT EXISTS fcm_tokens (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  token TEXT NOT NULL UNIQUE,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_fcm_tokens_user ON fcm_tokens(user_id);
