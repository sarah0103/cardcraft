import { OllamaEmbeddings } from "@langchain/ollama";
import { MemoryVectorStore } from "langchain/vectorstores/memory";
import type { Document } from "@langchain/core/documents";

const vectorStores = new Map<string, MemoryVectorStore>();

export async function storeDocuments(
  topic: string,
  documents: Document[],
): Promise<void> {
  const embeddings = new OllamaEmbeddings({
    model: "mxbai-embed-large:335m",
  });
  const store = await MemoryVectorStore.fromDocuments(documents, embeddings);
  vectorStores.set(topic, store);
}

export async function getVectorStore(
  topic: string,
): Promise<MemoryVectorStore | undefined> {
  return vectorStores.get(topic);
}
