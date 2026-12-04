import {
  ragEvaluationDataset,
  type EvaluationQuery,
} from "../data/rag-evaluation-dataset.js";

import type { RetrievalResult, StrategyType } from "../types/embeddingType.js";

import {
  mmrResults03,
  mmrResults05,
  mmrResults07,
  mmrResults09,
  traditionalResults,
} from "./evaluation-runner.service.js";

import {
  hitRateAtK,
  precisionAtK,
  recallAtK,
  reciprocalRankAtK,
} from "./evaluation.service.js";
import { cosineSimilarity } from "./mmr.service.js";

export function compareRetrievalStrategies(
  evaluationQueries: EvaluationQuery[],
  strategyResults: Map<string, RetrievalResult[]>,
  k: number,
): StrategyType[] {
  if (evaluationQueries.length === 0) {
    return [];
  }

  if (!Number.isInteger(k) || k <= 0) {
    throw new Error("K must be a positive integer");
  }

  const result: StrategyType[] = [];

  // Step 1: Iterate through each strategy
  for (const [strategyName, retrievalResults] of strategyResults) {
    // Step 2: Create lookup Map using queryId
    const resultsMap = new Map(
      retrievalResults.map((item) => [item.queryId, item.retrievedDocumentIds]),
    );

    let totalPrecision = 0;
    let totalRecall = 0;
    let totalHitRate = 0;
    let totalRR = 0;
    let totalILD: number = 0

    // Step 3: Evaluate every query
    for (const query of evaluationQueries) {
      const retrievedIds = resultsMap.get(query.id) ?? [];

      totalPrecision += precisionAtK(
        retrievedIds,
        query.relevantDocumentIds,
        k,
      );

      totalRecall += recallAtK(retrievedIds, query.relevantDocumentIds, k);

      totalHitRate += hitRateAtK(retrievedIds, query.relevantDocumentIds, k);

      totalRR += reciprocalRankAtK(retrievedIds, query.relevantDocumentIds, k);


    }

    // Step 4: Calculate averages
    const queryCount = evaluationQueries.length;

    result.push({
      strategy: strategyName,
      precisionAtK: totalPrecision / queryCount,
      recallAtK: totalRecall / queryCount,
      hitRateAtK: totalHitRate / queryCount,
      mrr: totalRR / queryCount,
    });
  }

  return result;
}

// Step 5: Prepare all strategies
// const straS


export function intraListDiversity(
  embeddings: number[][],
): number {
  // Your implementation
  if (embeddings.length < 2) return 0;

  let cosineDistance: number = 0

  for (let i = 0; i < embeddings.length; i++) {
    for (let j = i + 1; j < embeddings.length; j++) {
      const similarity = cosineSimilarity(embeddings[i], embeddings[j])
      cosineDistance += 1 - similarity
    }
  }

  const k = embeddings.length * (embeddings.length - 1) / 2

  return cosineDistance / k

}

const embeddings: number[][] = [
  [1, 0],
  [0.9, 0.1],
  [0, 1],
];

console.log(intraListDiversity(embeddings));