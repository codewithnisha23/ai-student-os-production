const express = require("express");
const router = express.Router();
const OpenAI = require("openai");
const auth = require("../middleware/auth");

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});

router.post("/", auth, async (req, res) => {
  const { subject } = req.body;

  const prompt = `
Exam tomorrow for ${subject}.
Give:
- important questions
- revision plan
- 24hr strategy
`;

  const completion = await client.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [{ role: "user", content: prompt }],
  });

  res.json({
    sos: completion.choices[0].message.content
  });
});

module.exports = router;