CREATE TABLE IF NOT EXISTS user_avatars (
  user_id UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  head VARCHAR(50) NOT NULL DEFAULT 'default_head',
  body VARCHAR(50) NOT NULL DEFAULT 'default_body',
  armor VARCHAR(50),
  accessory VARCHAR(50),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
