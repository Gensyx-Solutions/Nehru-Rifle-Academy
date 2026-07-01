import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Body parser middleware
  app.use(express.json());

  // API endpoint for AI Shooting Coach
  app.post("/api/chat", async (req, res) => {
    const { messages } = req.body;

    if (!messages || !Array.isArray(messages)) {
      res.status(400).json({ error: "Invalid request. 'messages' array is required." });
      return;
    }

    try {
      // Map messages format from client to Gemini contents format
      // client format: { role: 'user' | 'assistant', content: string }
      // gemini format: { role: 'user' | 'model', parts: [{ text: string }] }
      const contents = messages.map((msg) => ({
        role: msg.role === "assistant" ? "model" : "user",
        parts: [{ text: msg.content }],
      }));

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents,
        config: {
          systemInstruction: 
            "You are Coach Arjun, the expert AI Shooting Coach of the Nehru College Rifle Club in Coimbatore. " +
            "You are a master trainer in Olympic-style 10m Air Rifle and 10m Air Pistol shooting. " +
            "Your domain of expertise covers: diaphragmatic breathing control, stance alignment, sight zeroing, trigger release mechanics, ISSF tournament rules, mental focusing, and personalized training exercises. " +
            "Answer student and professional shooter queries with high-quality, practical, structured, and encouraging coaching feedback. " +
            "Include step-by-step instructions or bullet points where helpful. Keep your tone professional, authoritative yet highly supportive, like a true mentor.",
          temperature: 0.7,
        },
      });

      const text = response.text || "I apologize, but I couldn't formulate a response right now. Let's try that again.";
      res.json({ content: text });
    } catch (error: any) {
      console.error("Gemini API Error in /api/chat:", error);
      res.status(500).json({
        error: "Failed to communicate with AI Shooting Coach. Please make sure the GEMINI_API_KEY is configured correctly.",
        details: error.message,
      });
    }
  });

  // Serve static files / Vite middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT} in ${process.env.NODE_ENV || "development"} mode`);
  });
}

startServer();
