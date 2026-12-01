# Docker Reference

## Created Images
- **App image:** `rag-learning:latest` (built from `Dockerfile`)
- **Database image:** `pgvector/pgvector:pg17`

## Common Commands

Start containers in the background:
```bash
docker compose up -d
```

Rebuild the `rag-learning:latest` image (after dependency/Dockerfile changes or to snapshot latest `src/`):
```bash
docker build -t rag-learning:latest .
# or via Compose:
docker compose up -d --build
```

Check status and logs:
```bash
docker compose ps
docker compose logs -f app
```

Seed the database:
```bash
docker compose exec app npx tsx src/config/seed.ts
```

Run MMR search:
```bash
docker compose exec app npx tsx src/mmr-index.ts
```

Run `rag-learning:latest` standalone (with your config env):
```bash
docker run --rm -p 3000:3000 --env-file ./src/config/env/.env.development rag-learning:latest
```

Stop containers (keeps `pgdata` database volume):
```bash
docker compose down
```
