import type { Topic } from "../lib/types";

export default function Topic({ name }: Topic) {
  return (
    <div className="w-full p-2 border border-slate-600 bg-slate-700 rounded-lg cursor-pointer hover:bg-slate-600 transition-all duration-300 flex items-center justify-between text-white shadow-sm">
      <span className="text-lg font-medium">{name}</span>
    </div>
  );
}
