INSERT INTO levels (level, xp_required, title) VALUES
  (1, 0, 'Novato'),
  (2, 100, 'Aprendiz'),
  (3, 300, 'Aventurero'),
  (4, 600, 'Guerrero'),
  (5, 1000, 'Héroe')
ON CONFLICT (level) DO NOTHING;
