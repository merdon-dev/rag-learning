import type { MMRScoredDocument } from "../types/embeddingType.js";

export const mockDocuments: MMRScoredDocument[] = [
  {
    id: "doc-1",
    text: "How to reset your password",
    score: 0.96,
    embedding: [0.9, 0.1, 0.2, 0.1],
  },
  {
    id: "doc-2",
    text: "How to change your password",
    score: 0.94,
    embedding: [0.88, 0.15, 0.25, 0.1],
  },
  {
    id: "doc-3",
    text: "How to recover forgotten login credentials",
    score: 0.85,
    embedding: [0.2, 0.9, 0.1, 0.2],
  },
  {
    id: "doc-4",
    text: "How to enable two-factor authentication",
    score: 0.8,
    embedding: [0.1, 0.2, 0.9, 0.1],
  },
];
function dotProduct(a: number[], b: number[]): number {
  let product = 0;

  for (let i = 0; i < a.length; i++) {
    product += a[i] * b[i];
  }

  return product;
}

function magnitude(value: number[]): number {
  return Math.hypot(...value);
}

function validateVectors(a: number[], b: number[]): void {
  if (a.length !== b.length) {
    throw new Error("Vectors must have the same dimensions");
  }

  if (a.length === 0) {
    throw new Error("Vectors cannot be empty");
  }

  for (const value of a) {
    if (!Number.isFinite(value)) {
      throw new Error("Vector A must contain finite numbers");
    }
  }

  for (const value of b) {
    if (!Number.isFinite(value)) {
      throw new Error("Vector B must contain finite numbers");
    }
  }
}

// export function cosineSimilarity(a: number[], b: number[]): number {
//   validateVectors(a, b);

//   const magnitudeA = magnitude(a);
//   const magnitudeB = magnitude(b);

//   if (magnitudeA === 0 || magnitudeB === 0) {
//     throw new Error("Cosine similarity is undefined for zero vectors");
//   }

//   const dot = dotProduct(a, b);

//   const similarity = dot / (magnitudeA * magnitudeB);

//   return Math.max(-1, Math.min(1, similarity));
// }

export function selectMMRDocumentss(
  documents: MMRScoredDocument[],
  topK: number,
  lambda: number = 0.7,
): MMRScoredDocument[] {
  // Step 1: Validate inputs
  if (!Number.isInteger(topK) || topK <= 0) {
    throw new Error("Top K must be a positive integer");
  }

  if (!Number.isFinite(lambda) || lambda < 0 || lambda > 1) {
    throw new Error("Lambda must be between 0 and 1");
  }

  if (documents.length === 0) {
    return [];
  }

  // Step 2: Initialize collections
  const selectedDocs: MMRScoredDocument[] = [];
  const remainingDocs: MMRScoredDocument[] = [...documents];

  const highest = remainingDocs.reduce((best, current) => {
    return current.score > best.score ? current : best;
  });

  const highestIndex = remainingDocs.indexOf(highest);

  selectedDocs.push(highest);
  remainingDocs.splice(highestIndex, 1);

  // Step 4: Iteratively select documents using MMR
  while (selectedDocs.length < topK && remainingDocs.length > 0) {
    let bestCandidate: MMRScoredDocument | null = null;
    let bestMMRScore = Number.NEGATIVE_INFINITY;

    // Step 5: Evaluate every remaining candidate
    for (const candidate of remainingDocs) {
      let maxRedundancy = 0;

      // Compare candidate with already-selected documents
      for (const selected of selectedDocs) {
        const similarity = cosineSimilarity(
          candidate.embedding,
          selected.embedding,
        );

        maxRedundancy = Math.max(maxRedundancy, similarity);
      }

      // Step 6: Calculate MMR score
      const mmrScore = lambda * candidate.score - (1 - lambda) * maxRedundancy;

      // Step 7: Keep the candidate with the highest MMR score
      if (mmrScore > bestMMRScore) {
        bestMMRScore = mmrScore;
        bestCandidate = candidate;
      }
    }

    // Step 8: Move the winning candidate into selected documents
    if (!bestCandidate) {
      break;
    }

    selectedDocs.push(bestCandidate);

    const selectedIndex = remainingDocs.indexOf(bestCandidate);
    remainingDocs.splice(selectedIndex, 1);
  }

  // Step 9: Return selected documents
  return selectedDocs;
}

export function selectMMRDocumentsBeforeOptimize(
  documents: MMRScoredDocument[],
  topK: number,
  lambda: number = 0.7,
): MMRScoredDocument[] {
  // Step 1: Validate inputs
  if (!Number.isInteger(topK) || topK <= 0) {
    throw new Error("Top K must be a positive integer");
  }

  if (!Number.isFinite(lambda) || lambda < 0 || lambda > 1) {
    throw new Error("Lambda must be between 0 and 1");
  }

  if (documents.length === 0) {
    return [];
  }

  // Step 2: Initialize collections
  const selectedDocs: MMRScoredDocument[] = [];
  const remainingDocs: MMRScoredDocument[] = [...documents];

  const highest = remainingDocs.reduce((best, current) => {
    return current.score > best.score ? current : best;
  });
  const highestIndex = remainingDocs.indexOf(highest);

  selectedDocs.push(highest);
  remainingDocs.splice(highestIndex, 1);

  while (selectedDocs.length < topK && remainingDocs.length > 0) {
    let bestCandidate: MMRScoredDocument | null = null;
    let bestMMRScore: number = Number.NEGATIVE_INFINITY;
    for (const candidate of remainingDocs) {
      let maxRedundancy = 0;
      for (const selected of selectedDocs) {
        const similarity = cosineSimilarity(
          candidate.embedding,
          selected.embedding,
        );

        maxRedundancy = Math.max(maxRedundancy, similarity);
      }
      const bestScore = lambda * candidate.score - (1 - lambda) * maxRedundancy;

      if (bestScore > bestMMRScore) {
        bestMMRScore = bestScore;
        bestCandidate = candidate;
      }
    }

    if (!bestCandidate) {
      break;
    }

    selectedDocs.push(bestCandidate);
    const selectedIndex = remainingDocs.indexOf(bestCandidate);
    remainingDocs.splice(selectedIndex, 1);
  }
  return selectedDocs;
}

// export function selectMMRDocuments(
//   documents: MMRScoredDocument[],
//   topK: number,
//   lambda: number = 0.7,
// ): MMRScoredDocument[] {
//   // Step 1: Validate inputs
//   if (!Number.isInteger(topK) || topK <= 0) {
//     throw new Error("Top K must be a positive integer");
//   }

//   if (!Number.isFinite(lambda) || lambda < 0 || lambda > 1) {
//     throw new Error("Lambda must be between 0 and 1");
//   }

//   if (documents.length === 0) {
//     return [];
//   }

//   // Step 2: Initialize collections
//   const selectedDocs: MMRScoredDocument[] = [];
//   const remainingDocs = [...documents];

//   const redundancyMap = new Map<MMRScoredDocument, number>();

//   // Step 3: Select highest-relevance document
//   const highest = remainingDocs.reduce((best, current) => {
//     return current.score > best.score ? current : best;
//   });

//   const highestIndex = remainingDocs.indexOf(highest);

//   selectedDocs.push(highest);
//   remainingDocs.splice(highestIndex, 1);

//   // Step 4: Initialize redundancy against first selected document
//   for (const candidate of remainingDocs) {
//     const similarity = cosineSimilarity(candidate.embedding, highest.embedding);

//     redundancyMap.set(candidate, similarity);
//   }

//   // Step 5: Iterative MMR selection
//   while (selectedDocs.length < topK && remainingDocs.length > 0) {
//     let bestCandidate: MMRScoredDocument | null = null;
//     let bestMMRScore = Number.NEGATIVE_INFINITY;

//     // Find the best candidate using cached redundancy
//     for (const candidate of remainingDocs) {
//       const maxRedundancy = redundancyMap.get(candidate)!;

//       const mmrScore = lambda * candidate.score - (1 - lambda) * maxRedundancy;

//       if (mmrScore > bestMMRScore) {
//         bestMMRScore = mmrScore;
//         bestCandidate = candidate;
//       }
//     }

//     if (!bestCandidate) break;

//     // Select winner
//     selectedDocs.push(bestCandidate);

//     const selectedIndex = remainingDocs.indexOf(bestCandidate);
//     remainingDocs.splice(selectedIndex, 1);

//     redundancyMap.delete(bestCandidate);

//     // Stop if we have reached topK
//     if (selectedDocs.length >= topK) break;

//     // Update redundancy against newly selected document
//     for (const candidate of remainingDocs) {
//       const similarity = cosineSimilarity(
//         candidate.embedding,
//         bestCandidate.embedding,
//       );

//       const previousRedundancy = redundancyMap.get(candidate) ?? 0;

//       redundancyMap.set(candidate, Math.max(previousRedundancy, similarity));
//     }
//   }

//   return selectedDocs;
// }

// const result = selectMMRDocuments(mockDocuments, 3, 0.7);

export interface MMRScoredDocument {
  id: string;
  content: string;
  embedding: number[];
  score: number;
}

export interface MMRSelection {
  document: MMRScoredDocument;
  relevanceScore: number;
  redundancyScore: number | null;
  mmrScore: number | null;
  selectionRound: number;
}

export function cosineSimilarity(a: number[], b: number[]): number {
  if (a.length !== b.length || a.length === 0) {
    throw new Error("Invalid embedding dimensions");
  }

  let dotProduct = 0;
  let magnitudeA = 0;
  let magnitudeB = 0;

  for (let i = 0; i < a.length; i++) {
    dotProduct += a[i] * b[i];
    magnitudeA += a[i] ** 2;
    magnitudeB += b[i] ** 2;
  }

  const denominator = Math.sqrt(magnitudeA) * Math.sqrt(magnitudeB);

  if (denominator === 0) {
    throw new Error("Cannot compare zero vectors");
  }

  return dotProduct / denominator;
}

export function selectMMRDocuments(
  documents: MMRScoredDocument[],
  topK: number,
  lambda: number = 0.7,
): MMRSelection[] {
  // Step 1: Validate inputs
  if (!Number.isInteger(topK) || topK <= 0) {
    throw new Error("Top K must be a positive integer");
  }

  if (!Number.isFinite(lambda) || lambda < 0 || lambda > 1) {
    throw new Error("Lambda must be between 0 and 1");
  }

  if (documents.length === 0) {
    return [];
  }

  // Step 2: Initialize collections
  const selectedDocs: MMRSelection[] = [];
  const remainingDocs = [...documents];

  const redundancyMap = new Map<MMRScoredDocument, number>();

  // Step 3: Select the highest-relevance document
  const highest = remainingDocs.reduce((best, current) => {
    return current.score > best.score ? current : best;
  });

  const highestIndex = remainingDocs.indexOf(highest);

  selectedDocs.push({
    document: highest,
    relevanceScore: highest.score,
    redundancyScore: null,
    mmrScore: null,
    selectionRound: 1,
  });

  remainingDocs.splice(highestIndex, 1);

  // Step 4: Initialize redundancy against first selected document
  for (const candidate of remainingDocs) {
    const similarity = cosineSimilarity(candidate.embedding, highest.embedding);

    redundancyMap.set(candidate, similarity);
  }

  // Step 5: Iterative MMR selection
  while (selectedDocs.length < topK && remainingDocs.length > 0) {
    let bestCandidate: MMRScoredDocument | null = null;
    let bestMMRScore = Number.NEGATIVE_INFINITY;
    let bestRedundancyScore = 0;

    // Step 6: Calculate MMR for every remaining candidate
    for (const candidate of remainingDocs) {
      const maxRedundancy = redundancyMap.get(candidate);

      if (maxRedundancy === undefined) {
        throw new Error("Missing redundancy score");
      }

      const mmrScore = lambda * candidate.score - (1 - lambda) * maxRedundancy;

      if (mmrScore > bestMMRScore) {
        bestMMRScore = mmrScore;
        bestCandidate = candidate;
        bestRedundancyScore = maxRedundancy;
      }
    }

    if (!bestCandidate) break;

    // Step 7: Select the winning candidate
    selectedDocs.push({
      document: bestCandidate,
      relevanceScore: bestCandidate.score,
      redundancyScore: bestRedundancyScore,
      mmrScore: bestMMRScore,
      selectionRound: selectedDocs.length + 1,
    });

    const selectedIndex = remainingDocs.indexOf(bestCandidate);

    remainingDocs.splice(selectedIndex, 1);
    redundancyMap.delete(bestCandidate);

    // Step 8: Update redundancy against newly selected document
    for (const candidate of remainingDocs) {
      const similarity = cosineSimilarity(
        candidate.embedding,
        bestCandidate.embedding,
      );

      const previousRedundancy = redundancyMap.get(candidate);

      if (previousRedundancy === undefined) {
        throw new Error("Missing previous redundancy score");
      }

      redundancyMap.set(candidate, Math.max(previousRedundancy, similarity));
    }
  }

  return selectedDocs;
}

var searchDocument = async function (query: string) {};
