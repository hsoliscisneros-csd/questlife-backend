CREATE TABLE IF NOT EXISTS achievements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code VARCHAR(50) UNIQUE NOT NULL,
  title VARCHAR(100) NOT NULL,
  description TEXT,
  condition_type VARCHAR(30) NOT NULL,
  condition_value INTEGER NOT NULL CHECK (condition_value > 0),
  xp_reward INTEGER NOT NULL DEFAULT 0 CHECK (xp_reward >= 0),
  badge_icon VARCHAR(50),
  created_at TIMESTAMPTZ DEFAULT NOW()
);
