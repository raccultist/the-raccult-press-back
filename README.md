# the-raccult-press-api

Backend de **THE RACCULT PRESS** — plataforma cultural multi-vertical (Vertical 1: Tatuaje).

Ver visión de producto en `../CLAUDE.md` y arquitectura en `../ARCHITECTURE.md`.

## Estructura

```
apps/
├── core-api/    # NestJS — monolito modular (identity, verticals, profiles, editorial)
└── media-svc/   # Go — procesamiento de imágenes (stub Fase 0)
packages/
└── contracts/   # DTOs/OpenAPI/proto compartidos
infra/           # terraform + k8s + docker
docs/adr/        # Architecture Decision Records
docker-compose.yml
```

## Desarrollo local

```bash
# 1. Dependencias de datos (Postgres + Redis)
docker compose up -d

# 2. core-api
cd apps/core-api
cp .env.example .env
npm install
npm run start:dev        # http://localhost:4000/api
```

### Endpoints disponibles (Fase 0)

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/health` | Health check |
| GET | `/api/verticals` | Lista de verticales |
| GET | `/api/verticals?status=active` | Solo verticales activas |
| GET | `/api/verticals/:slug` | Una vertical por slug |
