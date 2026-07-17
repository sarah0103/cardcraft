import express, { type Request, type Response } from "express";
import multer from "multer";
import { loadAndSplitPDFFiles } from "../services/pdfProcessor.ts";
import { storeDocuments } from "../services/vectorStore.ts";
import { generateFlashcards } from "../services/flashcardGenerator.ts";

const upload = multer({ storage: multer.memoryStorage() });
const router = express.Router();

const cardsByTopic = new Map<string, any[]>();
const topicNames = new Set<string>();

router.post(
  "/newTopic",
  upload.array("pdfs"),
  async (req: Request, res: Response): Promise<void> => {
    try {
      const topic = req.body.name;
      const files = req.files as Express.Multer.File[];
      if (!topic || !files || files.length === 0) {
        res
          .status(400)
          .send("Topic-Name und mindestens eine PDF-Datei erforderlich");
        return;
      }
      if (topicNames.has(topic)) {
        res.status(400).send("Topic mit diesem Namen existiert bereits");
        return;
      }
      const docs = await loadAndSplitPDFFiles(files);
      await storeDocuments(topic, docs);
      topicNames.add(topic);
      createFlashcards(topic, docs);
      res.json({ topic });
    } catch (error) {
      console.error(error);
      res.status(500).send("Fehler bei Topic-Erstellung");
    }
  },
);

router.get("/getCards", (req: Request, res: Response): void => {
  const topic = req.query.name as string;
  if (!topic) {
    res.status(400).send("Topic-Name erforderlich");
    return;
  }

  const cards = cardsByTopic.get(topic);
  if (!cards) {
    res.status(404).send("Keine Karteikarten gefunden");
    return;
  }

  res.json(cards);
});

router.get("/getTopics", (req: Request, res: Response): void => {
  res.json(Array.from(topicNames));
});

async function createFlashcards(topic: string, docs: any[]): Promise<void> {
  const cards = await generateFlashcards(docs);
  cardsByTopic.set(topic, cards);
}

export default router;
