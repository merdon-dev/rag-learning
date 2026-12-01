import { searchDocuments } from "./services/search-document.service.js";

async function main() {
  const query = "How do database indexes improve query performance?";

  const result = await searchDocuments(query);

  console.log("\n========== FINAL RESULTS ==========");

  console.log(
    "Traditional document IDs:",
    result.traditionalTopK.map(({ id }: { id: string }) => id),
  );

  console.log(
    "MMR document IDs:",
    result.mmrTopK.map((doc) => doc.id),
  );
}

main().catch(console.error);
