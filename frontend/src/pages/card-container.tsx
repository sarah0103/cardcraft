import { useEffect, useState } from "react";
import type { Card } from "../lib/types";
import CardComponent from "../components/card";

export default function CardContainer({ cards }: { cards: Card[] }) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    setIndex(0);
    setFlipped(false);
  }, [cards]);

  if (!cards.length) {
    return (
      <div className="flex-1 flex items-center justify-center text-slate-300">
        <div className="text-center">
          <div className="text-4xl mb-4">📚</div>
          <div>
            Karteikarten werden gerade erstellt. Du kannst die Zeit nutzen und
            dem LLM Fragen über deine Dateien stellen.
          </div>
        </div>
      </div>
    );
  }
  const safeIndex = Math.min(index, cards.length - 1);
  const card = cards[safeIndex];

  const handleFlip = () => setFlipped((f) => !f);

  const handlePrev = () => {
    setFlipped(false);
    setIndex((i) => (i > 0 ? i - 1 : cards.length - 1));
  };
  const handleNext = () => {
    setFlipped(false);
    setIndex((i) => (i < cards.length - 1 ? i + 1 : 0));
  };

  return (
    <div className="flex flex-col items-center justify-center h-full w-full">
      <div
        className="relative w-[32rem] h-72 perspective cursor-pointer mb-8 mx-auto hover:scale-105 transition-transform duration-300"
        onClick={handleFlip}
      >
        <CardComponent
          question={card.question}
          answer={card.answer}
          flipped={flipped}
        />
      </div>

      <div className="flex gap-6 items-center justify-center w-full">
        <button
          onClick={handlePrev}
          className="text-2xl px-6 py-3 bg-slate-700 border border-slate-600 text-white rounded-lg font-bold hover:bg-slate-600 transition-all duration-300 shadow-sm"
        >
          ←
        </button>

        <div className="text-sm font-medium text-slate-300 w-24 text-center">
          {safeIndex + 1} / {cards.length}
        </div>

        <button
          onClick={handleNext}
          className="text-2xl px-6 py-3 bg-slate-700 border border-slate-600 text-white rounded-lg font-bold hover:bg-slate-600 transition-all duration-300 shadow-sm"
        >
          →
        </button>
      </div>
    </div>
  );
}
