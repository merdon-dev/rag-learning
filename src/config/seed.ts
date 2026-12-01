import { ragTestDocuments } from "../data/rag-test-data.js";
import { storeDocument } from "../services/document.service.js";

async function main() {
  const data = ragTestDocuments;

  console.log(`Starting ingestion: ${data.length} documents`);

  for (let i = 0; i < data.length; i++) {
    const chunk = data[i];

    await storeDocument(chunk.id, chunk.content);

    console.log(`[${i + 1}/${data.length}] Stored: ${chunk.id}`);
  }

  console.log("Document ingestion completed!");
}

main().catch((error) => {
  console.error("Seeding failed:", error);
  process.exitCode = 1;
});
