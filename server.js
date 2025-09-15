// server.js
import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// 🔑 Replace with your real OpenRouter API key (KEEP IT PRIVATE)
const OPENROUTER_API_KEY = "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";
const MODEL = "openai/gpt-4o-mini";

// Proxy endpoint
app.post("/api/ai", async (req, res) => {
  try {
    const response = await fetch("https://api.openrouter.ai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: MODEL,
        messages: req.body.messages
      })
    });

    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error("❌ AI request failed:", err);
    res.status(500).json({ error: "AI request failed" });
  }
});

// Start server
app.listen(3000, () => {
  console.log("✅ Server running at http://localhost:3000");
});
