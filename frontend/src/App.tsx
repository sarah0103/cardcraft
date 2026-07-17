import { BrowserRouter, Routes, Route } from "react-router-dom";
import TopicContainer from "./pages/topic-container";
import Input from "./pages/input";
import ChatContainer from "./pages/chat-container";

function App() {
  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<TopicContainer />} />
          <Route path="/input" element={<Input />} />
          <Route path="/chat-container/:topic" element={<ChatContainer />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
