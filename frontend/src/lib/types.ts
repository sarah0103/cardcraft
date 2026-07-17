export type Topic = {
  name: string;
};

export type Card = {
  question: string;
  answer: string;
};

export type ChatMessage = {
  sender: "user" | "llm";
  text: string;
};
