import { ragPostgresBatch1 } from "../data/rag-postgres-batch-1.js";
import { storeDocument } from "../services/document.service.js";

async function main() {
  console.log(`Starting PostgreSQL batch: ${ragPostgresBatch1.length} chunks`);

  for (let i = 0; i < ragPostgresBatch1.length; i++) {
    const chunk = ragPostgresBatch1[i];

    await storeDocument(chunk.id, chunk.content);

    console.log(`[${i + 1}/${ragPostgresBatch1.length}] Stored: ${chunk.id}`);
  }

  console.log("PostgreSQL batch 1 completed!");
}

main().catch((error) => {
  console.error("PostgreSQL batch failed:", error);
  process.exitCode = 1;
});
