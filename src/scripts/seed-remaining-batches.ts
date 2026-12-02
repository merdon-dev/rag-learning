import { ragAuthBatch3 } from "../data/rag-auth-batch-3.js";
import { ragTransactionsBatch2Extra } from "../data/rag-transactions-batch-2-extra.js";
import { ragApiBatch4 } from "../data/rag-api-batch-4.js";
import { ragVectorBatch5 } from "../data/rag-vector-batch-5.js";

import { storeDocument } from "../services/document.service.js";

async function main() {
  const allChunks = [
    ...ragTransactionsBatch2Extra,
    ...ragAuthBatch3,
    ...ragApiBatch4,
    ...ragVectorBatch5,
  ];

  const uniqueChunks = new Map(allChunks.map((chunk) => [chunk.id, chunk]));

  if (uniqueChunks.size !== allChunks.length) {
    throw new Error("Duplicate chunk IDs detected!");
  }

  console.log(`Total chunks to ingest: ${allChunks.length}`);

  for (let i = 0; i < allChunks.length; i++) {
    const chunk = allChunks[i];

    await storeDocument(chunk.id, chunk.content);

    console.log(`[${i + 1}/${allChunks.length}] Stored: ${chunk.id}`);
  }

  console.log("All batches ingested successfully!");
}

main().catch((error) => {
  console.error("Ingestion failed:", error);
  process.exitCode = 1;
});
