import { generateAIEmbedding } from "./embedding.service.js";
import { RETRIEVAL_QUERY } from "../config/embedding.config.js";

const queryEmbeddingCache = new Map<string, Promise<number[]>>();

export async function getQueryEmbedding(query: string): Promise<number[]> {
  const normalizedQuery = query.trim();

  if (!normalizedQuery) {
    throw new Error("Query cannot be empty");
  }

  const cachedEmbedding = queryEmbeddingCache.get(normalizedQuery);

  if (cachedEmbedding) {
    return cachedEmbedding;
  }

  const embeddingPromise = generateAIEmbedding(
    normalizedQuery,
    RETRIEVAL_QUERY,
  ).then((result) => {
    const embedding = result.embedding;

    if (!embedding) {
      throw new Error("Embedding generation failed");
    }

    if (embedding.length !== 768 || !embedding.every(Number.isFinite)) {
      throw new Error("Invalid embedding generated");
    }

    return embedding;
  });

  queryEmbeddingCache.set(normalizedQuery, embeddingPromise);

  try {
    return await embeddingPromise;
  } catch (error) {
    queryEmbeddingCache.delete(normalizedQuery);
    throw error;
  }
}

export function clearQueryEmbeddingCache(): void {
  queryEmbeddingCache.clear();
}

export function getQueryEmbeddingCacheSize(): number {
  return queryEmbeddingCache.size;
}
