export const ragPostgresBatch1 = [
  {
    id: "pg-05",
    content:
      "PostgreSQL Hash indexes store hash codes derived from indexed column values. They support equality comparisons using the equals operator but cannot efficiently support range conditions or retrieve rows in sorted order.",
  },
  {
    id: "pg-06",
    content:
      "PostgreSQL GiST indexes provide a framework for indexing complex data types such as geometric objects and ranges. Their supported operators depend on the operator class, and some GiST indexes support nearest-neighbor searches.",
  },
  {
    id: "pg-07",
    content:
      "PostgreSQL SP-GiST indexes support partitioned search structures such as quadtrees, k-d trees, and radix trees. They are useful for data that can be divided into non-overlapping partitions, including spatial and hierarchical data.",
  },
  {
    id: "pg-08",
    content:
      "PostgreSQL BRIN indexes store summaries of consecutive physical table block ranges instead of individual row entries. They are particularly effective for large tables where indexed values correlate with physical row order, such as timestamp columns in time-series data.",
  },
  {
    id: "pg-09",
    content:
      "A PostgreSQL partial index contains entries only for rows matching a specified WHERE condition. For example, an index on orders where status equals pending can reduce index size when queries frequently retrieve pending orders.",
  },
  {
    id: "pg-10",
    content:
      "PostgreSQL expression indexes store the result of an expression calculated from one or more table columns. For example, an index on LOWER(email) can accelerate case-insensitive searches using WHERE LOWER(email) equals a specified email address.",
  },
  {
    id: "pg-11",
    content:
      "A PostgreSQL multicolumn B-tree index stores multiple indexed columns in a defined order. Its effectiveness depends heavily on the leading columns because queries filtering on leftmost index columns can narrow the search more efficiently.",
  },
  {
    id: "pg-12",
    content:
      "An index-only scan in PostgreSQL retrieves required column values directly from an index without accessing the table heap for every matching row. It is possible when the index contains all required columns and visibility information allows heap access to be avoided.",
  },
  {
    id: "pg-13",
    content:
      "PostgreSQL covering indexes use the INCLUDE clause to store additional non-key columns in an index. These included columns cannot be used as search keys, but they can provide values needed by SELECT queries and make index-only scans possible.",
  },
  {
    id: "pg-14",
    content:
      "A PostgreSQL sequential scan reads table pages sequentially to find matching rows. The query planner may prefer a sequential scan over an index scan when a large percentage of table rows must be retrieved because random heap access can be more expensive.",
  },
  {
    id: "pg-15",
    content:
      "A PostgreSQL bitmap index scan combines matching row locations from one or more indexes into a bitmap. A subsequent bitmap heap scan visits the corresponding table pages efficiently, reducing repeated random access when multiple rows match.",
  },
  {
    id: "pg-16",
    content:
      "PostgreSQL B-tree indexes can return rows in index order and may eliminate the need for an explicit sorting operation. This is useful for queries using ORDER BY with indexed columns, particularly when combined with LIMIT to retrieve the first few results.",
  },
  {
    id: "pg-17",
    content:
      "A PostgreSQL unique index prevents duplicate indexed key values from being stored in a table. Unique constraints are commonly implemented using unique B-tree indexes, allowing the database to enforce data integrity during inserts and updates.",
  },
  {
    id: "pg-18",
    content:
      "PostgreSQL indexes improve read performance but introduce overhead during INSERT, UPDATE, and DELETE operations because affected indexes must also be maintained. Unnecessary indexes consume storage and increase write costs, so index usage should be monitored.",
  },
  {
    id: "pg-19",
    content:
      "PostgreSQL GIN indexes can accelerate JSONB containment queries. The jsonb_ops operator class supports a broader set of JSONB operators, while jsonb_path_ops supports fewer operators but can be more efficient for supported containment searches.",
  },
  {
    id: "pg-20",
    content:
      "PostgreSQL CREATE INDEX CONCURRENTLY builds an index without blocking ordinary INSERT, UPDATE, and DELETE operations for the duration of the build. It requires more work than a regular index creation and cannot run inside a transaction block.",
  },
];
