# RAG Learning

Express + TypeScript + Prisma 7 + PostgreSQL (`pgvector`) project for experimenting with embeddings, semantic search, Maximal Marginal Relevance (MMR), and retrieval evaluation using Gemini (`gemini-embedding-001`).

## Environment Setup

Place your environment file at `src/config/env/.env.development`:

```env
PORT=3000
GEMINI_API_KEY="your_gemini_api_key"
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/rag_learning"
```

- Host commands (`npx prisma ...`, `npm run ...`) connect to `localhost:5432`.
- Inside Docker, `docker-compose.yml` overrides `DATABASE_URL` to `postgresql://postgres:postgres@db:5432/rag_learning?schema=public`.

## Docker Setup

- **App image:** `rag-learning:latest`
- **Database image:** `pgvector/pgvector:pg17` (persisted in Docker volume `pgdata`)

Start services:
```bash
docker compose up -d
```

Rebuild the `rag-learning:latest` image:
```bash
docker compose up -d --build
# or build standalone:
docker build -t rag-learning:latest .
```

Check status / logs / health:
```bash
docker compose ps
docker compose logs -f app
curl http://localhost:3000/health
```

Stop containers (keeps `pgdata` volume):
```bash
docker compose down
```

## Syncing Seeded Documents Across PCs (Backup & Restore)

Docker volumes (`rag-learning_pgdata`) are local to each machine and do not sync via Git. A pre-seeded backup of all 105 documents (including embeddings) is stored in `documents-backup.sql`.

### Export backup (from source PC)
```bash
docker exec rag-learning-db sh -c "pg_dump -U postgres -d rag_learning --data-only --inserts --on-conflict-do-nothing --table=documents > /tmp/documents-backup.sql"
docker cp rag-learning-db:/tmp/documents-backup.sql ./documents-backup.sql
docker exec rag-learning-db rm -f /tmp/documents-backup.sql
```

### Restore backup (on target PC, without re-generating embeddings)

Make sure containers are running (`docker compose up -d`) so the `documents` table exists, then import:

**Git Bash / Linux / macOS:**
```bash
docker exec -i rag-learning-db psql -v ON_ERROR_STOP=1 -U postgres -d rag_learning < documents-backup.sql
```

**PowerShell:**
```powershell
Get-Content -Raw documents-backup.sql | docker exec -i rag-learning-db psql -v ON_ERROR_STOP=1 -U postgres -d rag_learning
```

Verify row count:
```bash
docker exec rag-learning-db psql -U postgres -d rag_learning -c "SELECT COUNT(*) FROM documents;"
```

## Seeding & Running Scripts in Docker

If you want to re-seed from scratch via Gemini API instead of restoring `documents-backup.sql`:

```bash
docker compose exec app npx tsx src/config/seed.ts
docker compose exec app npx tsx src/scripts/seed-postgres-batch-1.ts
docker compose exec app npx tsx src/scripts/seed-transactions-batch-2.ts
docker compose exec app npx tsx src/scripts/seed-remaining-batches.ts
```

Run MMR search & evaluation:
```bash
docker compose exec app npx tsx src/mmr-index.ts
docker compose exec app npx tsx src/services/evaluation.service.ts
```
