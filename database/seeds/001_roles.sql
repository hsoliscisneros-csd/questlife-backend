INSERT INTO roles (id, name) VALUES
  (1, 'admin'),
  (2, 'user')
ON CONFLICT (id) DO NOTHING;
