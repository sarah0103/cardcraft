# CardCraft

CardCraft ist eine KI-gestützte Karteikarten-Generierung aus PDF-Dokumenten mittels RAG. Lade PDFs hoch, erhalte automatisch generierte Lernkarten und chatte mit einem LLM über deine Dokumente.

## Getting Started

### Voraussetzungen

- Node.js 24.x
- Ollama mit Modell qwen3:8b und mxbai-embed-large:335m
  ```bash
  ollama pull qwen3:8b
  ollama pull mxbai-embed-large:335m
  ```

### Installation

```bash
npm install
```

### Anwendung starten

Backend:

```bash
npm run backend
```

Frontend:

```bash
npm run frontend
```

## Nutzung

1. **Topic erstellen**: PDF-Dateien hochladen und Topic-Namen eingeben
2. **Karteikarten lernen**: Automatisch generierte Lernkarten durchgehen
3. **Mit LLM über Dokumente chatten**: Fragen zu den hochgeladenen Inhalten stellen