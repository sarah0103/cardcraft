import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { Topic, Card } from "../lib/types";
import TopicComponent from "../components/topic";
import CardContainer from "./card-container";

export default function TopicContainer() {
  const [topics, setTopics] = useState<Topic[]>([]);
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [cards, setCards] = useState<Card[]>([]);

  useEffect(() => {
    const fetchTopics = async () => {
      const response = await fetch("/api/getTopics");
      const data = await response.json();
      setTopics(Object.values(data).map((name) => ({ name: name as string })));
    };
    fetchTopics();
  }, []);

  const handleTopicClick = async (topic: Topic) => {
    setSelectedTopic(topic);
    const response = await fetch(
      `/api/getCards?name=${encodeURIComponent(topic.name)}`,
    );
    if (response.status == 404) {
      setCards([]);
      return;
    }
    const data = await response.json();
    setCards(data);
  };

  return (
    <div className="flex w-screen h-screen bg-slate-900">
      {/* Topic-List */}
      <div className="border border-slate-700 bg-slate-800 m-4 px-2 rounded-lg shadow-md w-[30%] min-h-[80vh] flex flex-col items-center">
        <Link to="/input">
          <button className="bg-slate-700 text-white rounded-lg font-medium hover:bg-slate-600 transition-all duration-300 px-4 py-2 mt-4">
            Thema erstellen
          </button>
        </Link>
        <div className="w-full flex flex-col gap-2 mt-4">
          {topics.map((topic) => (
            <div key={topic.name} onClick={() => handleTopicClick(topic)}>
              <TopicComponent name={topic.name} />
            </div>
          ))}
        </div>
      </div>
      {/* Card-Container */}
      {selectedTopic && (
        <div className="flex-1 flex flex-col relative">
          <CardContainer cards={cards} />
          <Link to={`/chat-container/${selectedTopic?.name}`}>
            <button className="absolute right-4 bottom-4 bg-slate-700 text-white px-4 py-2 rounded-lg shadow font-medium hover:bg-slate-600 transition-all duration-300">
              Zum Chat
            </button>
          </Link>
        </div>
      )}
    </div>
  );
}
