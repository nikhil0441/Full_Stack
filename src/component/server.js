// server.js
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const OpenAI = require("openai");

const app = express();
app.use(cors());
app.use(express.json());

// Make sure you have OPENAI_API_KEY in a .env file
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.post("/chat", async (req, res) => {
  const { messages } = req.body;

  if (!messages) {
    return res.status(400).json({ error: "Messages are required" });
  }

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini", // A powerful and cost-effective model
      messages: [
        {
          role: "system",
          content: "You are a helpful assistant for an e-commerce site.",
        },
        ...messages,
      ],
      max_tokens: 150,
    });

    res.json({ response: completion.choices[0].message });
  } catch (error) {
    console.error("Error communicating with OpenAI:", error);
    res.status(500).json({ error: "Failed to get response from AI" });
  }
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
