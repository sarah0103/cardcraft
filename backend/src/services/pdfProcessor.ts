import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import type { Document } from "@langchain/core/documents";

const textSplitter = new RecursiveCharacterTextSplitter({
  chunkSize: 500,
  chunkOverlap: 100,
});

export async function loadAndSplitPDFFiles(
  files: Express.Multer.File[],
): Promise<Document[]> {
  const allChunks: Document[] = [];

  for (const file of files) {
    const loader = new PDFLoader(new Blob([file.buffer]));
    const docs = await loader.load();

    const splits = await textSplitter.splitDocuments(docs);
    allChunks.push(...splits);
  }

  return allChunks;
}
