import express, { type Request, type Response } from "express";
import { askQuestion } from "../services/rag.ts";

const router = express.Router();

router.post("/askllm", async (req: Request, res: Response): Promise<void> => {
  try {
    const { question, topic } = req.body;
    if (!question || !topic) {
      res.status(400).send("Frage und Topic-Name erforderlich");
      return;
    }
    const answer = await askQuestion(question, topic);
    res.json({ answer });
  } catch (error) {
    console.error(error);
    res.status(500).send("Fehler bei der LLM-Anfrage");
  }
});

export default router;
