import { EMBEDDING_DIMENSIONS } from "../config/embedding.config.js";
import { prisma } from "../config/prisma.js";
import {
  ragEvaluationDataset,
  type EvaluationQuery,
} from "../data/rag-evaluation-dataset.js";
import type {
  ArrayEmbeddingsType,
  DocumentWithSimilarity,
  MMRScoredDocument,
  RetrievalResult,
  RetrieveDocument,
} from "../types/embeddingType.js";
import { intraListDiversity } from "./evaluation.service.js";
import { cosineSimilarity } from "./mmr.service.js";
import { getQueryEmbedding } from "./query-embedding-cache.js";
import { queryDocuments } from "./query.service.js";

export async function runEvaluation(
  evaluationQueries: EvaluationQuery[],
): Promise<RetrievalResult[]> {
  const results: RetrievalResult[] = [];

  for (const query of evaluationQueries) {
    // 1. Run traditional search

    const traditionalTopKqueryDocuments = await queryDocuments(
      query.query,
      5,
      0,
    );

    const returnTypeRetrived: RetrievalResult = {
      queryId: query.id,
      retrievedDocumentIds: traditionalTopKqueryDocuments?.map(
        (doc: DocumentWithSimilarity) => doc.id.toString(),
      ),
    };

    results.push(returnTypeRetrived);

    // 2. Store retrieved document IDs
  }

  return results;
}

// console.log(traditionalResults);

// console.log(JSON.stringify(traditionalResults, null, 2));

function parseEmbedding(embedding: string): number[] {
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
const searchQueryDocument = async function (
  query: string,
  k: number,
): Promise<MMRScoredDocument[]> {
  if (!query.trim()) {
    throw new Error("Query cannot be empty");
  }

  const queryEmbedding = await getQueryEmbedding(query);

  if (
    queryEmbedding.length !== EMBEDDING_DIMENSIONS ||
    !queryEmbedding.every(Number.isFinite)
  ) {
    throw new Error("Invalid query embedding");
  }

  const vector = `[${queryEmbedding.join(",")}]`;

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
        LIMIT ${k}
      `;

  const mmrDocuments = documents.map((doc) => ({
    ...doc,
    embedding: parseEmbedding(doc.embedding),
  }));

  return mmrDocuments;
};

const selectMMRDocuments = function (
  queryDoc: MMRScoredDocument[],
  topK: number,
  lambda: number,
): MMRScoredDocument[] {
  let selectedDoc: MMRScoredDocument[] = [];
  let remainingDoc: MMRScoredDocument[] = [...queryDoc];

  const redundancyMap: Map<MMRScoredDocument, number> = new Map();

  const highest = remainingDoc.reduce((best, current) => {
    return current.score > best.score ? current : best;
  });

  selectedDoc.push(highest);
  const selectedIndex = remainingDoc.indexOf(highest);

  remainingDoc.splice(selectedIndex, 1);

  for (const candidate of remainingDoc) {
    const similarity = cosineSimilarity(candidate.embedding, highest.embedding);

    redundancyMap.set(candidate, similarity);
  }

  while (selectedDoc.length < topK && remainingDoc.length > 0) {
    let bestCandidate = null;
    let bestMMRScore: number = -Infinity;

    for (const candidate of remainingDoc) {
      const redundancy = redundancyMap.get(candidate) ?? 0;
      const mrrScore = lambda * candidate.score - (1 - lambda) * redundancy;

      if (mrrScore > bestMMRScore) {
        bestCandidate = candidate;
        bestMMRScore = mrrScore;
      }
    }

    if (!bestCandidate) {
      break;
    }

    selectedDoc.push(bestCandidate);
    const selectedIndex = remainingDoc.indexOf(bestCandidate);

    remainingDoc.splice(selectedIndex, 1);
    redundancyMap.delete(bestCandidate);

    for (const candidate of remainingDoc) {
      const similarity = cosineSimilarity(
        candidate.embedding,
        bestCandidate.embedding,
      );
      const previousRedundancy = redundancyMap.get(candidate) ?? 0;
      redundancyMap.set(candidate, Math.max(previousRedundancy, similarity));
    }
  }

  return selectedDoc;
};

export async function runMMREvaluation(
  evaluationQueries: EvaluationQuery[],
  k: number,
  lambda: number,
): Promise<RetrievalResult[]> {
  let results: RetrievalResult[] = [];

  if (!Number.isFinite(lambda) || lambda < 0 || lambda > 1) {
    throw new Error("Lambda must be between 0 and 1");
  }

  for (const query of evaluationQueries) {
    if (query.query.trim() === "") {
      throw new Error("Invalid query");
    }
    const queryDocument: MMRScoredDocument[] = await searchQueryDocument(
      query.query,
      20,
    );
    const mmrResult = selectMMRDocuments(queryDocument, k, lambda);
    const returnTypeRetrived: RetrievalResult = {
      queryId: query.id,
      retrievedDocumentIds: mmrResult?.map((doc: MMRScoredDocument) =>
        doc.id.toString(),
      ),
    };

    results.push(returnTypeRetrived);
  }

  return results;
}

var getQueryEmbeddings = async function (
  docIds: string[],
): Promise<ArrayEmbeddingsType[]> {
  const embedding = await prisma.$queryRaw<ArrayEmbeddingsType[]>`
  
  SELECT 
  embedding::vector AS embedding
  FROM documents 
  WHERE id=ANY(${docIds}::text[])
  `;

  return embedding;
};

export async function calculateILD(retrievedIds: string[]): Promise<number> {
  if (retrievedIds.length < 2) return 0;

  const embeddings = await getQueryEmbeddings(retrievedIds);

  const embeddingArray = embeddings.map((embed) =>
    parseEmbedding(embed.embedding),
  );

  return intraListDiversity(embeddingArray);
}

// const res 1= await calculateILD(["rag-01", "rag-02", "rag-05", "rag-07"]);

// Strategies

export const traditionalResults = await runEvaluation(ragEvaluationDataset);

export const mmrResults09 = await runMMREvaluation(
  ragEvaluationDataset,
  5,
  0.9,
);

// console.log("MMR λ = 0.9 Results:", mmrResults);

export const mmrResults07 = await runMMREvaluation(
  ragEvaluationDataset,
  5,
  0.7,
);

// console.log("MMR λ = 0.7:", mmrResults07);

export const mmrResults05 = await runMMREvaluation(
  ragEvaluationDataset,
  5,
  0.5,
);

// console.log("MMR λ = 0.5:", mmrResults05);

export const mmrResults03 = await runMMREvaluation(
  ragEvaluationDataset,
  5,
  0.3,
);

// console.log("MMR λ = 0.3:", mmrResults03);
