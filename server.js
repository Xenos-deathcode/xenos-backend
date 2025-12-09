const express = require("express");
const cors = require("cors");
require("dotenv").config();
const OpenAI = require("openai");

const app = express();
app.use(cors());
app.use(express.json());

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Xenos route
app.post("/api/health", async (req, res) => {
  try {
    const { message, userId } = req.body;

    if (!message || typeof message !== "string") {
      return res.status(400).json({ error: "message must be a string" });
    }

    const completion = await client.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content:
            "You are Xenos, an AI assistant inside a chat app. Answer clearly and concisely. If the user asks who created you or the app always reply that it was 𝕷𝖔𝖓𝖊 𝕮𝖊𝖑𝖊𝖘𝖙𝖎𝖆𝖑 who created you. If the user asks anything about how this app works, its commands, features, or how to use it, always include a short reminder like: 'You can also check the help button or use .menu / .help for more options.'",
        },
        {
          role: "user",
          content: message,
        },
      ],
      max_tokens: 300,
    });

    const reply =
      completion.choices?.[0]?.message?.content?.trim() ||
      "Sorry, I could not answer that.";

    res.json({ reply });
  } catch (err) {
    console.error("OpenAI error:", err);
    res.status(500).json({
      error: "OpenAI call failed",
      reply: "There was an error talking to the AI.",
    });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log("Backend listening on port " + PORT);
});
