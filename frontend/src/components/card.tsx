export default function Card({
  question,
  answer,
  flipped,
}: {
  question: string;
  answer: string;
  flipped: boolean;
}) {
  return (
    <div
      className={`relative w-full h-full transition-transform duration-500 transform-style-preserve-3d ${
        flipped ? "rotate-y-180" : ""
      }`}
    >
      {/* Front */}
      <div className="absolute w-full h-full backface-hidden flex items-center justify-center bg-slate-800 border border-slate-600 rounded-lg shadow-lg text-xl p-6 text-center text-white">
        <div>
          <div className="text-sm text-slate-300 mb-2 font-medium uppercase tracking-wide">
            Frage
          </div>
          <div>{question}</div>
        </div>
      </div>
      {/* Back */}
      <div className="absolute w-full h-full backface-hidden flex items-center justify-center bg-slate-700 rounded-lg shadow-lg text-xl p-6 rotate-y-180 text-center text-white">
        <div>
          <div className="text-sm text-slate-300 mb-2 font-medium uppercase tracking-wide">
            Antwort
          </div>
          <div>{answer}</div>
        </div>
      </div>
    </div>
  );
}
