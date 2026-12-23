import type { CodeChunk } from "@/features/reviews/types/review";
import { getPineconeIndex } from "@/features/pinecone/client";

const CONTEXT_RESULTS = 10;
const UPSERT_BATCH_SIZE = 90;

export function buildPrNamespace(repoFullName: string, prNumber: number) {
  return `${repoFullName.replace("/", "--")}--pr-${prNumber}`;
}

export async function saveChunksToPinecone(
  namespace: string,
  chunks: CodeChunk[],
) {
  const index = getPineconeIndex();

  // namespace() scopes vectors so this PR never mixes with repo-wide sync data
  for (let start = 0; start < chunks.length; start += UPSERT_BATCH_SIZE) {
    const documents = chunks
      .slice(start, start + UPSERT_BATCH_SIZE)
      .map((chunk) => ({
        _id: chunk.id,
        chunk_text: chunk.text,
        filePath: chunk.filePath,
      }));

    await index.namespace(namespace).documents.upsert({ documents });
  }
}

export async function searchPrContext(namespace: string, query: string) {
  const index = getPineconeIndex();

  const response = await index.namespace(namespace).documents.search({
    scoreBy: [{ type: "embed", field: "chunk_text", query }],
    topK: CONTEXT_RESULTS,
    includeFields: ["chunk_text", "filePath"],
  });

  const snippets: string[] = [];

  for (const match of response.matches) {
    if (!match.chunk_text) {
      continue;
    }

    snippets.push(`File: ${match.filePath}\n${match.chunk_text}`);
  }

  return snippets;
}
