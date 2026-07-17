import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import type { ChatMessage } from "../lib/types";

export default function ChatContainer() {
  const topic = useParams<{ topic: string }>();
  const navigate = useNavigate();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    const userMsg: ChatMessage = { sender: "user", text: input };
    setMessages((msgs) => [...msgs, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/askllm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: input, topic: topic.topic }),
      });
      const data = await res.json();
      const cleanAnswer = data.answer
        .replace(/<think>[\s\S]*?<\/think>/gi, "")
        .trim();

      setMessages((msgs) => [
        ...msgs,
        { sender: "llm", text: cleanAnswer || "Keine Antwort erhalten." },
      ]);
    } catch {
      setMessages((msgs) => [
        ...msgs,
        { sender: "llm", text: "Fehler beim Laden der Antwort." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen w-screen bg-slate-900">
      <div className="p-4 bg-slate-800 border-b border-slate-700 text-white text-xl font-bold shadow flex items-center">
        <button
          onClick={() => navigate("/")}
          className="mr-4 bg-slate-700 hover:bg-slate-600 text-white rounded-full p-2 shadow transition"
          title="Zurück"
        >
          ←
        </button>
        <span>
          Chat zu: <span className="font-semibold">{topic.topic}</span>
        </span>
      </div>
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[70%] px-4 py-2 rounded-2xl shadow
                ${
                  msg.sender === "user"
                    ? "bg-slate-700 text-white rounded-br-none"
                    : "bg-slate-800 text-white rounded-bl-none border border-slate-700"
                }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="max-w-[70%] px-4 py-2 rounded-2xl shadow bg-slate-800 text-slate-300 border border-slate-700 italic">
              Antwort wird geladen
            </div>
          </div>
        )}
      </div>
      <form
        onSubmit={sendMessage}
        className="flex gap-2 p-4 bg-slate-800 border-t border-slate-700"
      >
        <input
          className="flex-1 rounded-full border-2 border-slate-600 bg-slate-700 text-white placeholder-slate-400 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:border-slate-500"
          placeholder="Frage stellen..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={loading}
        />
        <button
          type="submit"
          className="bg-slate-700 border-2 border-slate-600 px-6 py-2 text-white rounded-full font-bold shadow hover:bg-slate-600 hover:border-slate-500 transition"
          disabled={loading}
        >
          Senden
        </button>
      </form>
    </div>
  );
}
