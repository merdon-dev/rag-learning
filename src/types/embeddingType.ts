export type DocumentType = {
  id: string;
  text: string;
};

export interface EmbeddingResult {
  text: string;
  embedding: number[];
}
export interface DocumentWithSimilarity {
  id: string;
  content: string;
  similarity: number;
}

export type Document = {
  id: string;
  text: string;
  embedding: number[];
};

export interface ScoredDocument {
  id: string;
  content: string;
  score: number;
}

export interface MMRScoredDocument extends ScoredDocument {
  embedding: number[];
}
export interface RetrieveDocument extends ScoredDocument {
  embedding: string;
}

export interface RetrievalResult {
  queryId: string;
  retrievedDocumentIds: string[];
}

export interface StrategyType {
  strategy: string;
  precisionAtK: number;
  recallAtK: number;
  hitRateAtK: number;
  mrr: number;
  ILD: number;
}

export interface ArrayEmbeddingsType {
  embedding: string;
}
