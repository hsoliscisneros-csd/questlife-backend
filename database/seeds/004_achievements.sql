INSERT INTO achievements (id, code, title, description, condition_type, condition_value, xp_reward, badge_icon) VALUES
  ('b2000001-0000-4000-8000-000000000001', 'FIRST_TASK', 'Primera victoria', 'Completa tu primera tarea', 'tasks_count', 1, 20, 'sword'),
  ('b2000001-0000-4000-8000-000000000002', 'TASKS_10', 'Cazador de misiones', 'Completa 10 tareas en total', 'tasks_count', 10, 50, 'target'),
  ('b2000001-0000-4000-8000-000000000003', 'STREAK_7', 'Racha de fuego', 'Mantén 7 días de racha global', 'streak_days', 7, 75, 'flame'),
  ('b2000001-0000-4000-8000-000000000004', 'LEVEL_3', 'Aventurero', 'Alcanza el nivel 3', 'level_reached', 3, 100, 'star')
ON CONFLICT (code) DO NOTHING;
