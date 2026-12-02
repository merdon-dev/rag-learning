import { storeDocument } from "../services/document.service.js";
import { ragTransactionsBatch2Extra } from "../data/rag-transactions-batch-2-extra.js";

async function main() {
  const data = ragTransactionsBatch2Extra;

  console.log(`Starting extra batch: ${data.length} chunks`);

  for (let i = 0; i < data.length; i++) {
    const chunk = data[i];

    await storeDocument(chunk.id, chunk.content);

    console.log(`[${i + 1}/${data.length}] Stored: ${chunk.id}`);
  }

  console.log("Extra transaction chunks completed!");
}

main().catch((error) => {
  console.error("Seeding failed:", error);
  process.exitCode = 1;
});
