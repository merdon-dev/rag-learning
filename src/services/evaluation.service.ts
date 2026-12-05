import { cosineSimilarity } from "./mmr.service.js";

export function precisionAtK(
  retrievedIds: string[],
  relevantIds: string[],
  k: number,
): number {
  const topK = retrievedIds.slice(0, k);

  const relevantSet = new Set(relevantIds);

  const relevantCount = topK.filter((id) => relevantSet.has(id)).length;

  return relevantCount / k;
}

const retrieved = ["pg-01", "pg-03", "api-01", "pg-11", "db-01"];

const relevant = ["pg-01", "pg-02", "pg-11", "pg-16"];

export var precisionatK = function (
  retrievedIds: string[],
  relevant: string[],
  k: number,
) {
  const topK = retrievedIds.slice(0, k);

  const releventSet = new Set(relevant);

  const releventCount = topK.filter((id) => releventSet.has(id)).length;

  return releventCount / k;
};

const retrievedIds = ["pg-01", "pg-02", "pg-03"];

const relevant2 = ["pg-01", "pg-02", "pg-04", "pg-05"];

const k = 3;

// console.log(precisionAtK(retrievedIds, relevant2, k));

export function recallAtK(
  retrievedIds: string[],
  relevant: string[],
  k: number,
) {
  const topK = retrievedIds.slice(0, k);

  const releventSet = new Set(relevant);

  const releventCount = topK.filter((id) => releventSet.has(id)).length;

  return releventCount / relevant.length;
}

// console.log(recallAtK(retrievedIds, relevant2, k));

export function hitRateAtK(
  retrievedIds: string[],
  relevantIds: string[],
  k: number,
): number {
  const topK = retrievedIds.slice(0, k);

  const releventSet = new Set(relevantIds);

  for (const relevant of topK) {
    if (releventSet.has(relevant)) {
      return 1;
    }
  }
  return 0;
}

// console.log("Hit Rate @ K", hitRateAtK(retrievedIds, relevant2, k));

export function reciprocalRankAtK(
  retrievedIds: string[],
  relevantIds: string[],
  k: number,
): number {
  const topK = retrievedIds.slice(0, k);

  const releventSet = new Set(relevantIds);

  for (const [index, relevant] of topK.entries()) {
    if (releventSet.has(relevant)) {
      return 1 / (index + 1);
    }
  }
  return 0;
}

// console.log(
//   "Reciprocal Rank @ K",
//   reciprocalRankAtK(retrievedIds, relevant2, k),
// );

type EvaluationQuery = {
  id: string;
  query: string;
  relevantDocumentIds: string[];
};

const evaluationQueries: EvaluationQuery[] = [
  {
    id: "eval-01",
    query: "How do B-tree indexes work?",
    relevantDocumentIds: ["pg-01", "pg-02"],
  },
  {
    id: "eval-02",
    query: "How does JWT authentication work?",
    relevantDocumentIds: ["auth-01", "auth-08"],
  },
  {
    id: "eval-03",
    query: "What is MMR?",
    relevantDocumentIds: ["rag-04"],
  },
];

const retrievedResults = new Map<string, string[]>([
  ["eval-01", ["pg-03", "pg-01", "pg-02", "api-01", "db-01"]],
  ["eval-02", ["auth-01", "auth-02", "auth-08", "db-01", "pg-01"]],
  ["eval-03", ["pg-01", "api-01", "rag-04", "rag-18", "db-01"]],
]);

export function meanReciprocalRank(
  evaluationQueries: EvaluationQuery[],
  retrievedResults: Map<string, string[]>,
  k: number,
) {
  if (evaluationQueries.length === 0) return 0;

  let totalRR = 0;

  for (const query of evaluationQueries) {
    const retrievedIds = retrievedResults.get(query.id) ?? [];

    const rr = reciprocalRankAtK(retrievedIds, query.relevantDocumentIds, k);
    totalRR += rr;
  }

  return totalRR / evaluationQueries.length;
}

// console.log(meanReciprocalRank(evaluationQueries, retrievedResults, 5));

var meanReciprocalRank2 = function (
  evaluationQueries: EvaluationQuery[],
  retrievedResults: Map<string, string[]>,
  k: number,
) {
  let totalRR = 0;

  for (const query of evaluationQueries) {
    const retrievedIds = retrievedResults.get(query.id) ?? [];

    const RR = reciprocalRankAtK(retrievedIds, query.relevantDocumentIds, k);

    totalRR += RR;
  }

  return totalRR / evaluationQueries.length;
};
// console.log(meanReciprocalRank2(evaluationQueries, retrievedResults, 5));

export function intraListDiversity(embeddings: number[][]): number {
  // Your implementation
  if (embeddings.length < 2) return 0;

  let cosineDistance: number = 0;

  for (let i = 0; i < embeddings.length; i++) {
    for (let j = i + 1; j < embeddings.length; j++) {
      const similarity = cosineSimilarity(embeddings[i], embeddings[j]);
      cosineDistance += 1 - similarity;
    }
  }

  const k = (embeddings.length * (embeddings.length - 1)) / 2;

  return cosineDistance / k;
}

// const embeddings: number[][] = [
//   [1, 0],
//   [0.9, 0.1],
//   [0, 1],
// ];

// console.log(intraListDiversity(embeddings));
