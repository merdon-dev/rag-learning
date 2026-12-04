import {
  EMBEDDING_DIMENSIONS,
  RETRIEVAL_QUERY,
} from "../config/embedding.config.js";

import { prisma } from "../config/prisma.js";
import type { RetrieveDocument } from "../types/embeddingType.js";

import { generateAIEmbedding } from "./embedding.service.js";
import { selectMMRDocuments } from "./mmr.service.js";

export function parseEmbedding(embedding: string): number[] {
  const parsed: unknown = JSON.parse(embedding);

  if (
    !Array.isArray(parsed) ||
    !parsed.every(
      (value): value is number =>
        typeof value === "number" && Number.isFinite(value),
    )
  ) {
    throw new Error("Invalid embedding");
  }

  if (parsed.length !== EMBEDDING_DIMENSIONS) {
    throw new Error("Invalid embedding dimensions");
  }

  return parsed;
}

export async function searchDocuments(query: string) {
  const CANDIDATE_LIMIT = 20;
  const FINAL_LIMIT = 5;

  if (!query.trim()) {
    throw new Error("Query cannot be empty");
  }

  // Step 1: Generate query embedding
  const queryEmbedding = await generateAIEmbedding(query, RETRIEVAL_QUERY);

  if (
    !queryEmbedding.embedding ||
    queryEmbedding.embedding.length !== EMBEDDING_DIMENSIONS ||
    !queryEmbedding.embedding.every(Number.isFinite)
  ) {
    throw new Error("Invalid query embedding");
  }

  const vector = `[${queryEmbedding.embedding.join(",")}]`;

  // Step 2: Retrieve candidates from PostgreSQL
  const documents: RetrieveDocument[] = await prisma.$queryRaw<
    RetrieveDocument[]
  >`
    SELECT
      id,
      content,
      embedding::text AS embedding,
      1 - (embedding <=> ${vector}::vector) AS score
    FROM documents
    WHERE embedding IS NOT NULL
    ORDER BY embedding <=> ${vector}::vector
    LIMIT ${CANDIDATE_LIMIT}
  `;

  // Step 3: Traditional Top-K retrieval
  const traditionalTopK = documents
    .slice(0, FINAL_LIMIT)
    .map(
      ({
        id,
        content,
        score,
      }: {
        id: string;
        content: string;
        score: number;
      }) => ({
        id,
        content,
        score,
      }),
    );

  // Step 4: Parse embeddings for MMR
  const mmrDocuments = documents.map((doc) => ({
    ...doc,
    embedding: parseEmbedding(doc.embedding),
  }));

  // Step 5: Apply MMR reranking
  const mmrResults = selectMMRDocuments(mmrDocuments, FINAL_LIMIT, 0.3);

  // Step 6: Traditional Top-K output
  console.log("\n========== TRADITIONAL TOP-5 ==========");

  console.table(
    traditionalTopK.map((doc) => ({
      id: doc.id,
      content: doc.content,
      relevanceScore: doc.score,
    })),
  );

  // Step 7: MMR detailed output
  console.log("\n========== MMR SELECTION DETAILS ==========");

  console.table(
    mmrResults.map((result) => ({
      id: result.document.id,
      relevanceScore: result.relevanceScore,
      redundancyScore: result.redundancyScore,
      mmrScore: result.mmrScore,
      selectionRound: result.selectionRound,
    })),
  );

  // Step 8: Final MMR documents
  const mmrTopK = mmrResults.map(({ document, relevanceScore }) => ({
    id: document.id,
    content: document.content,
    score: relevanceScore,
  }));

  console.log("\n========== FINAL MMR RESULTS ==========");

  console.table(
    mmrTopK.map((doc) => ({
      id: doc.id,
      content: doc.content,
      score: doc.score,
    })),
  );

  return {
    traditionalTopK,
    mmrTopK,
    mmrDetails: mmrResults,
  };
}
