import { ragTransactionsBatch2 } from "../data/rag-transactions-batch-2.js";
import { storeDocument } from "../services/document.service.js";

async function main() {
  console.log(
    `Starting transaction batch: ${ragTransactionsBatch2.length} chunks`,
  );

  for (let i = 0; i < ragTransactionsBatch2.length; i++) {
    const chunk = ragTransactionsBatch2[i];

    await storeDocument(chunk.id, chunk.content);

    console.log(
      `[${i + 1}/${ragTransactionsBatch2.length}] Stored: ${chunk.id}`,
    );
  }

  console.log("Transaction batch 2 completed!");
}

main().catch((error) => {
  console.error("Transaction batch failed:", error);
  process.exitCode = 1;
});
