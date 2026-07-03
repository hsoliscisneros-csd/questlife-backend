CREATE TABLE IF NOT EXISTS user_missions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  mission_template_id UUID NOT NULL REFERENCES mission_templates(id) ON DELETE CASCADE,
  progress INTEGER NOT NULL DEFAULT 0 CHECK (progress >= 0),
  status VARCHAR(20) NOT NULL DEFAULT 'active',
  period_start DATE NOT NULL,
  period_end DATE NOT NULL,
  completed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (user_id, mission_template_id, period_start)
);

CREATE INDEX IF NOT EXISTS idx_user_missions_user_status ON user_missions(user_id, status);
