export const ragTransactionsBatch2 = [
  {
    id: "db-05",
    content:
      "A dirty read occurs when a transaction reads data written by another transaction that has not committed. PostgreSQL does not allow dirty reads; its Read Uncommitted isolation level behaves like Read Committed.",
  },
  {
    id: "db-06",
    content:
      "A non-repeatable read occurs when a transaction reads the same row twice and receives different values because another committed transaction modified that row between the reads. Transaction isolation levels determine whether this anomaly is possible.",
  },
  {
    id: "db-07",
    content:
      "A phantom read occurs when a transaction executes the same query twice and receives a different set of matching rows because another transaction inserted or deleted rows satisfying the query condition. PostgreSQL Repeatable Read prevents phantom reads.",
  },
  {
    id: "db-08",
    content:
      "PostgreSQL uses Multi-Version Concurrency Control, also called MVCC, to maintain multiple row versions. Each transaction works with a database snapshot so concurrent reads can access consistent data without normally blocking concurrent writes.",
  },
  {
    id: "db-09",
    content:
      "A PostgreSQL transaction snapshot determines which committed row versions are visible to a transaction. Under Read Committed, each statement obtains a new snapshot, while Repeatable Read uses a consistent snapshot for the transaction.",
  },
  {
    id: "db-10",
    content:
      "PostgreSQL Read Committed is the default transaction isolation level. Each statement sees data committed before that statement began, so two SELECT statements within the same transaction can observe different committed data.",
  },
  {
    id: "db-11",
    content:
      "PostgreSQL Repeatable Read provides a stable transaction snapshot. Repeated queries within the same transaction see a consistent view of committed data, although concurrent updates to rows modified by the transaction can cause serialization errors.",
  },
  {
    id: "db-12",
    content:
      "PostgreSQL Serializable isolation provides the strongest transaction isolation by ensuring successfully committed concurrent transactions behave as though they executed serially. Applications must handle serialization failures by retrying aborted transactions.",
  },
  {
    id: "db-13",
    content:
      "PostgreSQL SELECT FOR UPDATE acquires row-level locks on selected rows. Other transactions attempting conflicting updates, deletes, or row-locking operations must wait until the transaction holding the lock finishes.",
  },
  {
    id: "db-14",
    content:
      "PostgreSQL table-level locks control concurrent operations on database tables. Different lock modes have different conflict rules, allowing compatible operations to proceed concurrently while preventing conflicting schema or data operations.",
  },
  {
    id: "db-15",
    content:
      "A PostgreSQL deadlock occurs when two or more transactions wait for locks held by each other, creating a circular dependency. PostgreSQL detects deadlocks and aborts one transaction. Acquiring resources in a consistent order helps prevent deadlocks.",
  },
  {
    id: "db-16",
    content:
      "PostgreSQL advisory locks allow applications to coordinate access to application-defined resources using custom lock identifiers. Unlike row-level locks, advisory locks are not automatically associated with particular table rows.",
  },
  {
    id: "db-17",
    content:
      "Optimistic locking allows concurrent operations to proceed without acquiring long-held locks. Applications typically use a version column to detect whether another transaction modified a record before an update is applied.",
  },
  {
    id: "db-18",
    content:
      "Pessimistic locking acquires locks before modifying shared data to prevent conflicting operations from proceeding concurrently. In PostgreSQL, SELECT FOR UPDATE is commonly used when an application must protect selected rows during a transaction.",
  },
  {
    id: "db-19",
    content:
      "Write skew is a concurrency anomaly in which concurrent transactions read overlapping data and update different rows, violating a shared business rule. PostgreSQL Serializable isolation detects dangerous read-write dependencies and aborts transactions when necessary.",
  },
  {
    id: "db-20",
    content:
      "PostgreSQL Write-Ahead Logging, or WAL, records changes before modified data pages are written to the main data files. WAL supports crash recovery and durable commits by allowing the database to replay recorded changes after a failure.",
  },
];
