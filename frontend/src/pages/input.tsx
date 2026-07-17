import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Input() {
  const navigate = useNavigate();
  const [topicName, setTopicName] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newFiles = e.target.files;
    if (!newFiles) return;

    setFiles((prev) => {
      const combined = [...prev, ...Array.from(newFiles)];
      return combined;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!topicName.trim() || !files || files.length === 0) {
      return;
    }

    setIsLoading(true);

    try {
      const formData = new FormData();
      formData.append("name", topicName);

      Array.from(files).forEach((file) => {
        formData.append("pdfs", file);
      });

      const response = await fetch("/api/newTopic", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.statusText}`);
      }

      // Reset form
      setTopicName("");
      setFiles([]);
      (document.getElementById("documents") as HTMLInputElement).value = "";
    } catch (error) {
      setError("Fehler beim Erstellen des Topics. Bitte versuche es erneut.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-slate-800 rounded-lg shadow-lg border border-slate-700 p-6">
        <h1 className="text-2xl font-bold text-white mb-6 text-center">
          Neues Thema erstellen
        </h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="topic-name"
              className="block text-sm font-medium text-slate-300 mb-2"
            >
              Name:
            </label>
            <input
              type="text"
              id="topic-name"
              value={topicName}
              onChange={(e) => setTopicName(e.target.value)}
              required
              className="w-full px-3 py-2 border border-slate-600 bg-slate-700 text-white placeholder-slate-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-500"
            />
          </div>

          <div>
            <label
              htmlFor="documents"
              className="block text-sm font-medium text-slate-300 mb-2"
            >
              Dokumente:
            </label>
            <input
              type="file"
              id="documents"
              accept=".pdf"
              multiple
              onChange={handleFileChange}
              required
              className="w-full px-3 py-2 border border-slate-600 bg-slate-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-500 file:mr-3 file:py-1 file:px-3 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-slate-600 file:text-white hover:file:bg-slate-500"
            />
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => navigate("/")}
              className="flex-1 py-2 px-4 bg-slate-700 hover:bg-slate-600 text-white font-medium rounded-lg transition-all duration-300 shadow-sm"
            >
              Zurück
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 py-2 px-4 bg-slate-700 hover:bg-slate-600 disabled:bg-slate-800 disabled:cursor-not-allowed text-white font-medium rounded-lg transition-all duration-300 shadow-sm"
            >
              {isLoading ? "Hochladen..." : "Erstellen"}
            </button>
          </div>
        </form>
        {error && <div className="mt-4 text-red-500 text-sm">{error}</div>}
      </div>
    </div>
  );
}
