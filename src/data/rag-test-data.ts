export const ragTestDocuments = [
  {
    id: "pg-01",
    content:
      "PostgreSQL uses B-tree indexes by default to accelerate equality and range queries. B-tree indexes maintain sorted values, allowing the database to locate matching rows without scanning the entire table.",
  },
  {
    id: "pg-02",
    content:
      "Composite indexes contain multiple columns. PostgreSQL can efficiently use a composite B-tree index when queries filter using the leading columns of the index.",
  },
  {
    id: "pg-03",
    content:
      "GIN indexes in PostgreSQL are useful for JSONB columns, arrays, and full-text search. They help efficiently search for values contained within complex data structures.",
  },
  {
    id: "pg-04",
    content:
      "EXPLAIN ANALYZE executes a PostgreSQL query and displays its actual execution plan, execution time, row counts, and scanning methods.",
  },
  {
    id: "db-01",
    content:
      "ACID transactions guarantee atomicity, consistency, isolation, and durability. These properties help maintain reliable database operations even when failures occur.",
  },
  {
    id: "db-02",
    content:
      "PostgreSQL transaction isolation levels determine how concurrent transactions observe changes. Read Committed and Serializable provide different consistency guarantees.",
  },
  {
    id: "db-03",
    content:
      "Database deadlocks occur when transactions wait for resources held by each other. PostgreSQL detects deadlocks and aborts one transaction to resolve the conflict.",
  },
  {
    id: "db-04",
    content:
      "PostgreSQL uses Multi-Version Concurrency Control to allow readers and writers to operate concurrently without unnecessarily blocking each other.",
  },
  {
    id: "auth-01",
    content:
      "JWT authentication allows a server to issue signed tokens containing claims. Clients send these tokens with requests to authenticate their identity.",
  },
  {
    id: "auth-02",
    content:
      "Password hashing with bcrypt stores passwords as computationally expensive hashes rather than plaintext, reducing the impact of database credential leaks.",
  },
  {
    id: "auth-03",
    content:
      "Refresh token rotation replaces an existing refresh token whenever a new access token is issued. Reuse detection helps identify potentially compromised sessions.",
  },
  {
    id: "auth-04",
    content:
      "Role-Based Access Control assigns permissions to roles and users. Applications use these permissions to restrict access to protected resources.",
  },
  {
    id: "api-01",
    content:
      "REST API pagination divides large collections into smaller pages using page numbers, offsets, or cursors to reduce response size and improve performance.",
  },
  {
    id: "api-02",
    content:
      "API rate limiting restricts the number of requests a client can make within a time window, protecting services against excessive traffic.",
  },
  {
    id: "api-03",
    content:
      "Request validation checks incoming API data against expected schemas, types, required fields, and business rules before processing.",
  },
  {
    id: "api-04",
    content:
      "Centralized API error handling provides consistent error responses, status codes, and logging across application endpoints.",
  },
  {
    id: "rag-01",
    content:
      "Vector embeddings represent text as numerical vectors. Semantic search compares these vectors to find documents related to a user's query.",
  },
  {
    id: "rag-02",
    content:
      "Cosine similarity measures the angular similarity between two vectors. It is commonly used to compare query embeddings with document embeddings.",
  },
  {
    id: "rag-03",
    content:
      "Top-K retrieval selects the K highest-ranked documents according to query similarity. These documents are passed into the retrieval augmented generation pipeline.",
  },
  {
    id: "rag-04",
    content:
      "Maximum Marginal Relevance balances relevance and diversity when selecting documents. It penalizes candidates that are too similar to documents already selected.",
  },
];
