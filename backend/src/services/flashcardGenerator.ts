import { ChatOllama } from "@langchain/ollama";
import type { Document } from "@langchain/core/documents";

interface Flashcard {
  question: string;
  answer: string;
}

function parseCard(block: string): Flashcard | null {
  const lines = block
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

  // Extract lines that contain question and answer prefixes
  const questionIndex = lines.findIndex((l) =>
    /(\*\*)?frage:|question:|q:/i.test(l),
  );
  const answerIndex = lines.findIndex((l) =>
    /(\*\*)?antwort:|answer:|a:/i.test(l),
  );

  if (questionIndex === -1) return null;
  if (answerIndex === -1) return null;

  // Extract question
  let question = "";
  if (questionIndex !== -1) {
    const questionLine = lines[questionIndex];
    const questionPrefixMatch = questionLine?.match(/frage:|question:|q:/i);

    question =
      questionLine
        ?.slice(questionPrefixMatch!.index! + questionPrefixMatch![0].length)
        .trim() || "";

    // Collect all lines after the question line until the answer line or end of block
    // This allows for multi-line questions
    for (
      let i = questionIndex + 1;
      i < (answerIndex !== -1 ? answerIndex : lines.length);
      i++
    ) {
      question += " " + lines[i];
    }
    question = question.trim();
  }

  // Extract answer
  let answer = "";
  if (answerIndex !== -1) {
    const answerLine = lines[answerIndex];
    const answerPrefixMatch = answerLine?.match(/antwort:|answer:|a:/i);
    answer =
      answerLine
        ?.slice(answerPrefixMatch!.index! + answerPrefixMatch![0].length)
        .trim() || "";

    for (let i = answerIndex + 1; i < lines.length; i++) {
      answer += "\n" + lines[i];
    }
    answer = answer.trim();
  }

  return { question, answer };
}

export async function generateFlashcards(
  documents: Document[],
): Promise<Flashcard[]> {
  const llm = new ChatOllama({ model: "qwen3:8b", temperature: 0.3 });

  const combinedText = documents
    .map((doc: Document) => doc.pageContent)
    .join("\n\n");

  const prompt = `Erstelle Karteikarten über folgendem Inhalt. Erstelle nicht zu viele Karten, sondern so wenig wie möglich um alles wichtige abzudecken. Format: Frage: ..., Antwort: ...\n\n${combinedText}\n\nTrenne jede Karte durch --- oder ***`;

  const res = await llm.invoke(prompt);
  let text =
    typeof res.content === "string" ? res.content : String(res.content);
  text = text.replace(/<think>[\s\S]*?<\/think>/gi, "").trim();

  const cardBlocks = text
    .split(/[-*_=]{3,}/)
    .map((b) => b.trim())
    .filter(Boolean);

  const cards = cardBlocks
    .map(parseCard)
    .filter(
      (card): card is Flashcard =>
        card !== null && Boolean(card.question) && Boolean(card.answer),
    );

  return cards;
}
