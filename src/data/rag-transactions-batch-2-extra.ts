export const ragTransactionsBatch2Extra = [
  {
    id: "db-21",
    content:
      "PostgreSQL checkpoints ensure that modified data pages are flushed from shared memory to the database files and that a checkpoint record is written to the WAL. During crash recovery, PostgreSQL uses the latest checkpoint to determine where WAL replay should begin. Frequent checkpoints can increase disk I/O, while less frequent checkpoints can increase recovery time.",
  },
  {
    id: "db-22",
    content:
      "PostgreSQL VACUUM reclaims storage occupied by dead row versions created by UPDATE and DELETE operations. Regular VACUUM makes that space available for reuse by the database, maintains visibility information, and helps prevent transaction ID wraparound. VACUUM FULL additionally rewrites the table and requires an exclusive lock.",
  },
  {
    id: "db-23",
    content:
      "PostgreSQL transaction IDs, also called XIDs, identify transactions and help MVCC determine which row versions are visible to a transaction. Transaction IDs use a 32-bit counter that can wrap around. PostgreSQL freezes sufficiently old row versions through VACUUM to prevent transaction ID wraparound from making valid data appear invisible.",
  },
  {
    id: "db-24",
    content:
      "Database connection pooling reuses a limited number of established PostgreSQL connections instead of opening a new database connection for every application request. Connection pools reduce connection setup overhead and control database connection usage. Tools such as PgBouncer provide external connection pooling for PostgreSQL.",
  },
  {
    id: "db-25",
    content:
      "PostgreSQL transaction retry handling is necessary when concurrent transactions fail with serialization errors or deadlocks. SQLSTATE 40001 represents serialization_failure, while 40P01 represents deadlock_detected. Applications should retry the complete transaction, including its reads and business logic, rather than retrying only the failed SQL statement.",
  },
];
