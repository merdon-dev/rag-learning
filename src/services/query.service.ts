import { RETRIEVAL_QUERY } from "../config/embedding.config.js";
import { prisma } from "../config/prisma.js";
import type { DocumentWithSimilarity } from "../types/embeddingType.js";
import {
  EMBEDDING_DIMENSIONS,
  generateAIEmbedding,
} from "./embedding.service.js";
import { getQueryEmbedding } from "./query-embedding-cache.js";

export async function queryDocuments(
  query: string,
  topK: number,
  threshold: number,
): Promise<DocumentWithSimilarity[]> {
  if (!Number.isInteger(topK) || topK <= 0) {
    throw new Error("Top K must be a positive integer");
  }

  if (!query.trim()) {
    throw new Error("Search query must not be empty");
  }

  if (!Number.isFinite(threshold) || threshold < -1 || threshold > 1) {
    throw new Error("Threshold must be between -1 and 1");
  }

  // 1. Get cached embedding
  const embedding = await getQueryEmbedding(query);

  // 2. Validate dimensions
  if (embedding.length !== EMBEDDING_DIMENSIONS) {
    throw new Error(`Expected ${EMBEDDING_DIMENSIONS}-dimensional embedding`);
  }

  // 3. Validate embedding values
  if (!embedding.every(Number.isFinite)) {
    throw new Error("Embedding values must be finite numbers");
  }

  // 4. Convert to pgvector format
  const vector = `[${embedding.join(",")}]`;

  // 5. Execute vector similarity search
  return prisma.$queryRaw<DocumentWithSimilarity[]>`
    SELECT
      id,
      content,
      ROUND(
        (1 - (embedding <=> ${vector}::vector))::numeric,
        4
      ) AS similarity
    FROM documents
    WHERE
      1 - (embedding <=> ${vector}::vector) >= ${threshold}
    ORDER BY embedding <=> ${vector}::vector ASC
    LIMIT ${topK}
  `;
}
