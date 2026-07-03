INSERT INTO mission_templates (id, type, title, description, target_value, xp_reward, coin_reward) VALUES
  ('a1000001-0000-4000-8000-000000000001', 'daily', 'Guerrero del día', 'Completa 1 tarea hoy', 1, 25, 5),
  ('a1000001-0000-4000-8000-000000000002', 'daily', 'Ráfaga productiva', 'Completa 3 tareas hoy', 3, 50, 10),
  ('a1000001-0000-4000-8000-000000000003', 'weekly', 'Semana legendaria', 'Completa 10 tareas esta semana', 10, 150, 30),
  ('a1000001-0000-4000-8000-000000000004', 'monthly', 'Mes épico', 'Completa 30 tareas este mes', 30, 500, 100)
ON CONFLICT (id) DO NOTHING;
