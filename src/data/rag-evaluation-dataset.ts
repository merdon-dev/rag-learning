export interface EvaluationQuery {
  id: string;
  query: string;
  relevantDocumentIds: string[];
}

export const ragEvaluationDataset: EvaluationQuery[] = [
  // PostgreSQL & Indexing
  {
    id: "eval-01",
    query: "How do B-tree indexes improve PostgreSQL query performance?",
    relevantDocumentIds: ["pg-01", "pg-02", "pg-11", "pg-16"],
  },
  {
    id: "eval-02",
    query: "When should PostgreSQL use GIN indexes?",
    relevantDocumentIds: ["pg-03", "pg-19"],
  },
  {
    id: "eval-03",
    query: "What is the difference between partial and expression indexes?",
    relevantDocumentIds: ["pg-09", "pg-10"],
  },
  {
    id: "eval-04",
    query: "How does PostgreSQL perform an index-only scan?",
    relevantDocumentIds: ["pg-12", "pg-13"],
  },

  // Transactions & Database Internals
  {
    id: "eval-05",
    query: "How does MVCC allow concurrent database transactions?",
    relevantDocumentIds: ["db-04", "db-08", "db-09"],
  },
  {
    id: "eval-06",
    query:
      "What are the differences between Read Committed and Repeatable Read?",
    relevantDocumentIds: ["db-02", "db-10", "db-11"],
  },
  {
    id: "eval-07",
    query: "How do PostgreSQL deadlocks occur and get resolved?",
    relevantDocumentIds: ["db-03", "db-15"],
  },
  {
    id: "eval-08",
    query: "What is Write-Ahead Logging and why is it important?",
    relevantDocumentIds: ["db-20", "db-21"],
  },

  // Authentication & Security
  {
    id: "eval-09",
    query:
      "How does JWT authentication work and how should tokens be validated?",
    relevantDocumentIds: ["auth-01", "auth-08", "auth-09"],
  },
  {
    id: "eval-10",
    query: "How does refresh token rotation improve authentication security?",
    relevantDocumentIds: ["auth-03", "auth-10"],
  },
  {
    id: "eval-11",
    query: "What is the difference between OAuth 2.0 and OpenID Connect?",
    relevantDocumentIds: ["auth-11", "auth-12"],
  },
  {
    id: "eval-12",
    query:
      "How can applications prevent cross-site scripting and CSRF attacks?",
    relevantDocumentIds: ["auth-13", "auth-14"],
  },

  // API Development
  {
    id: "eval-13",
    query: "How does cursor-based pagination differ from offset pagination?",
    relevantDocumentIds: ["api-01", "api-09"],
  },
  {
    id: "eval-14",
    query: "How does API rate limiting protect backend services?",
    relevantDocumentIds: ["api-02", "api-10"],
  },
  {
    id: "eval-15",
    query: "How should an Express application handle API errors centrally?",
    relevantDocumentIds: ["api-04", "api-12", "api-18"],
  },
  {
    id: "eval-16",
    query: "How can APIs safely retry failed requests?",
    relevantDocumentIds: ["api-07", "api-15", "api-16"],
  },

  // RAG & Vector Search
  {
    id: "eval-17",
    query: "How do embeddings and cosine similarity enable semantic search?",
    relevantDocumentIds: ["rag-01", "rag-02", "rag-05", "rag-07"],
  },
  {
    id: "eval-18",
    query: "What is the difference between HNSW and IVFFlat indexes?",
    relevantDocumentIds: ["rag-08", "rag-09", "rag-10"],
  },
  {
    id: "eval-19",
    query: "How does Maximum Marginal Relevance improve retrieval diversity?",
    relevantDocumentIds: ["rag-04"],
  },
  {
    id: "eval-20",
    query: "How do chunking and chunk overlap affect RAG retrieval?",
    relevantDocumentIds: ["rag-13", "rag-14"],
  },
];
