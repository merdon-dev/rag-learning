import { prisma } from "../config/prisma.js";
import {
  EMBEDDING_DIMENSIONS,
  generateAIEmbedding,
} from "./embedding.service.js";

export async function storeDocument(
  id: string,
  content: string,
): Promise<void> {
  if (!id.trim()) {
    throw new Error("Document ID cannot be empty");
  }

  if (!content.trim()) {
    throw new Error("Document content cannot be empty");
  }

  const result = await generateAIEmbedding(content, "RETRIEVAL_DOCUMENT");

  if (
    result.embedding.length !== EMBEDDING_DIMENSIONS ||
    !result.embedding.every(Number.isFinite)
  ) {
    throw new Error("Invalid document embedding");
  }

  const vector = `[${result.embedding.join(",")}]`;

  await prisma.$executeRaw`
    INSERT INTO documents (id, content, embedding)
    VALUES (${id}, ${content}, ${vector}::vector)
    ON CONFLICT (id)
    DO UPDATE SET
      content = EXCLUDED.content,
      embedding = EXCLUDED.embedding
  `;
}
