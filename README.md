# QuestLife Backend

API REST — Node.js · Express · PostgreSQL · POO pura

## Requisitos

- Node.js 18+
- PostgreSQL 14+

## Configuración

```bash
cp .env.example .env
# Editar DATABASE_URL y JWT_SECRET
npm install
```

Crear la base de datos:

```sql
CREATE DATABASE questlife;
```

Migrar y sembrar:

```bash
npm run db:migrate
npm run db:seed
```

## Desarrollo

```bash
npm run dev
```

- API: http://localhost:3000/api
- Health: http://localhost:3000/api/health
- Swagger: http://localhost:3000/api/docs

## Estructura

```
src/
  models/        # Clases de dominio
  repositories/  # SQL parametrizado
  services/      # Lógica de negocio
  controllers/   # HTTP
  routes/
database/
  migrations/
  seeds/
docs/
  openapi.yaml
```
