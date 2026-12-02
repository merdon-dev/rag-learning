import { ragVectorBatch5 } from "../data/rag-vector-batch-5.js";
import { storeDocument } from "../services/document.service.js";

async function main() {
  const data = ragVectorBatch5;

  console.log(`Starting RAG batch: ${data.length} chunks`);

  for (let i = 0; i < data.length; i++) {
    const chunk = data[i];

    await storeDocument(chunk.id, chunk.content);

    console.log(`[${i + 1}/${data.length}] Stored: ${chunk.id}`);
  }

  console.log("RAG batch 5 completed!");
}

main().catch((error) => {
  console.error("RAG batch failed:", error);
  process.exitCode = 1;
});
