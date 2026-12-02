import { ragAuthBatch3 } from "../data/rag-auth-batch-3.js";
import { storeDocument } from "../services/document.service.js";

async function main() {
  const data = ragAuthBatch3;

  console.log(`Starting authentication batch: ${data.length} chunks`);

  for (let i = 0; i < data.length; i++) {
    const chunk = data[i];

    await storeDocument(chunk.id, chunk.content);

    console.log(`[${i + 1}/${data.length}] Stored: ${chunk.id}`);
  }

  console.log("Authentication batch 3 completed!");
}

main().catch((error) => {
  console.error("Authentication batch failed:", error);
  process.exitCode = 1;
});
