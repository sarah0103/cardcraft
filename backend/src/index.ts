import express from "express";
import cors from "cors";
import topicRoutes from "./routes/topic.ts";
import chatRoutes from "./routes/chat.ts";

const app = express();

app.use(
  cors({
    origin: true,
    credentials: true,
  }),
);

app.use(express.json());

app.use("/api", topicRoutes);
app.use("/api", chatRoutes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server läuft auf http://localhost:${PORT}`);
});
