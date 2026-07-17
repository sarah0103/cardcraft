import { Document } from "@langchain/core/documents";
import { Annotation } from "@langchain/langgraph";
import { pull } from "langchain/hub";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { getVectorStore } from "./vectorStore.js";
import { ChatOllama } from "@langchain/ollama";
import { StateGraph } from "@langchain/langgraph";
import { MemoryVectorStore } from "langchain/vectorstores/memory";

const llm = new ChatOllama({ model: "qwen3:8b", temperature: 0.3 });
const promptTemplate = await pull<ChatPromptTemplate>("rlm/rag-prompt");

const InputStateAnnotation = Annotation.Root({
  question: Annotation<string>,
  vectorStore: Annotation<MemoryVectorStore>,
});

const StateAnnotation = Annotation.Root({
  question: Annotation<string>,
  context: Annotation<Document[]>,
  answer: Annotation<string>,
  vectorStore: Annotation<MemoryVectorStore>,
});

const retrieve = async (state: typeof InputStateAnnotation.State) => {
  const retrievedDocs = await state.vectorStore.similaritySearch(
    state.question,
  );
  return { context: retrievedDocs };
};

const generate = async (state: typeof StateAnnotation.State) => {
  const docsContent = state.context.map((doc) => doc.pageContent).join("\n");
  const messages = await promptTemplate.invoke({
    question: state.question,
    context: docsContent,
  });
  const response = await llm.invoke(messages);
  return { answer: response.content };
};
const graph = new StateGraph(StateAnnotation)
  .addNode("retrieve", retrieve)
  .addNode("generate", generate)
  .addEdge("__start__", "retrieve")
  .addEdge("retrieve", "generate")
  .addEdge("generate", "__end__")
  .compile();

export async function askQuestion(
  question: string,
  topic: string,
): Promise<string> {
  const vectorStore = await getVectorStore(topic);
  if (!vectorStore) {
    throw new Error(`Vector store für topic "${topic}" nicht gefunden`);
  }
  const input = {
    question,
    vectorStore,
  };
  const result = await graph.invoke(input);
  return result.answer;
}
