FROM node:22-slim

RUN apt-get update -y && apt-get install -y --no-install-recommends openssl ca-certificates \
  && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY prisma ./prisma
COPY prisma7.config.ts tsconfig.json ./

RUN DATABASE_URL="postgresql://postgres:postgres@localhost:5432/rag_learning" npx prisma generate --config prisma7.config.ts

COPY src ./src


ENV PORT=3000

EXPOSE 3000

CMD ["sh", "-c", "npx prisma db push --config prisma7.config.ts && npx tsx src/server.ts"]
