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
const strategyResults = new Map<string, RetrievalResult[]>([
  ["traditional", traditionalResults],
  ["mmr-0.9", mmrResults09],
  ["mmr-0.7", mmrResults07],
  ["mmr-0.5", mmrResults05],
  ["mmr-0.3", mmrResults03],
]);

// Step 6: Execute comparison
const result = compareRetrievalStrategies(
  ragEvaluationDataset,
  strategyResults,
  5,
);

console.table(result);
