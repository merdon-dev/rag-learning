import { ragApiBatch4 } from "../data/rag-api-batch-4.js";
import { storeDocument } from "../services/document.service.js";

async function main() {
  const data = ragApiBatch4;

  console.log(`Starting API batch: ${data.length} chunks`);

  for (let i = 0; i < data.length; i++) {
    const chunk = data[i];

    await storeDocument(chunk.id, chunk.content);

    console.log(`[${i + 1}/${data.length}] Stored: ${chunk.id}`);
  }

  console.log("API batch 4 completed!");
}

main().catch((error) => {
  console.error("API batch failed:", error);
  process.exitCode = 1;
});
