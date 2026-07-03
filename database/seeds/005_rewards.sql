INSERT INTO rewards (id, name, description, type, price_coins, image_key) VALUES
  ('c3000001-0000-4000-8000-000000000001', 'Capa del novato', 'Capa violeta para tu avatar', 'cosmetic', 50, 'cape-novice'),
  ('c3000001-0000-4000-8000-000000000002', 'Espada básica', 'Arma cosmética de entrenamiento', 'cosmetic', 80, 'sword-basic'),
  ('c3000001-0000-4000-8000-000000000003', 'Insignia dorada', 'Badge exclusivo de tienda', 'badge', 120, 'badge-gold')
ON CONFLICT (id) DO NOTHING;
