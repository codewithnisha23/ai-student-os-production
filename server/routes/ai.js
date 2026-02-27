const express = require("express");
const router = express.Router();
const OpenAI = require("openai");
const Chat = require("../models/Chat");
const Task = require("../models/Task");
const auth = require("../middleware/auth");   // 🔥 CORRECT PATH

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});


// ================= HELPERS =================
function detectSubject(text) {
  const t = text.toLowerCase();
  if (t.includes("physics")) return "Physics";
  if (t.includes("math")) return "Math";
  if (t.includes("chem")) return "Chemistry";
  if (t.includes("bio")) return "Biology";
  return "General";
}

function detectPriority(text) {
  const t = text.toLowerCase();
  if (t.includes("important") || t.includes("revise")) return "high";
  if (t.includes("practice") || t.includes("solve")) return "medium";
  return "low";
}


// ================= SOS PLAN =================
router.post("/plan", auth, async (req, res) => {
  try {
    const { subject, days } = req.body;

    const prompt = `
Create ${days}-day exam preparation plan for ${subject}.
Include:
- tasks
- revision
- important questions
- timetable
`;

    const completion = await client.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [{ role: "user", content: prompt }],
    });

    const aiText = completion.choices[0].message.content;

    // 🔥 SAVE TASKS
    const lines = aiText.split("\n").filter(l => l.length > 5);

    for (let line of lines) {
      const lower = line.toLowerCase();

      if (
        lower.includes("study") ||
        lower.includes("revise") ||
        lower.includes("solve") ||
        lower.includes("practice")
      ) {
        await Task.create({
          title: line,
          completed: false,
          subject,
          priority: detectPriority(line),
          userId: req.userId,
          dueDate: new Date(Date.now() + 24 * 60 * 60 * 1000)
        });
      }
    }

    res.json({ plan: aiText });

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Plan error" });
  }
});


// ================= CHAT =================
router.post("/chat", auth, async (req, res) => {
  try {
    const { message } = req.body;

    const completion = await client.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [{ role: "user", content: message }],
    });

    const aiText = completion.choices[0].message.content;

    // SAVE CHAT
    await Chat.create({ role: "user", content: message, userId: req.userId });
    await Chat.create({ role: "assistant", content: aiText, userId: req.userId });

    // AUTO TASK CREATE
    const lines = aiText.split("\n").filter(t => t.length > 5);

    for (let line of lines) {
      const l = line.toLowerCase();

      if (
        l.includes("study") ||
        l.includes("revise") ||
        l.includes("solve") ||
        l.includes("practice") ||
        l.includes("complete")
      ) {
        await Task.create({
          title: line,
          completed: false,
          subject: detectSubject(line),
          priority: detectPriority(line),
          userId: req.userId,
          dueDate: new Date(Date.now() + 24 * 60 * 60 * 1000)
        });
      }
    }

    res.json({
      role: "assistant",
      content: aiText,
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "AI error" });
  }
});
router.post("/timetable", auth, async (req, res) => {
  try {
    console.log("BODY:", req.body);
    res.json({ timetable: "Test working" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: err.message });
  }
});
router.post("/mocktest", auth, async (req, res) => {
  try {
    const { subject, topics } = req.body;

    const prompt = `
Create a full mock test for ${subject}.

Topics:
${topics}

Include:
- 10 MCQs
- 5 short answers
- 2 long questions
- answer key at end
`;

    const completion = await client.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [{ role: "user", content: prompt }],
    });

    const aiText = completion.choices[0].message.content;

    res.json({ test: aiText });

  } catch (err) {
    res.status(500).json({ error: "Mock test error" });
  }
});
router.post("/questionpaper", auth, async (req, res) => {
  try {
    const { subject, topics } = req.body;

    const prompt = `
Generate an exam question paper for ${subject}.

Topics:
${topics}

Include:
- Section A MCQ
- Section B short answers
- Section C long answers
`;

    const completion = await client.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [{ role: "user", content: prompt }],
    });

    res.json({
      paper: completion.choices[0].message.content
    });

  } catch (err) {
    res.status(500).json({ error: "Paper error" });
  }
});
router.post("/pyq", auth, async (req, res) => {
  try {
    const { subject, topics } = req.body;

    const prompt = `
For ${subject}, list the most frequently asked exam questions.

Topics:
${topics}

Mark:
- Very important
- Repeated questions
`;

    const completion = await client.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [{ role: "user", content: prompt }],
    });

    res.json({
      pyq: completion.choices[0].message.content
    });

  } catch (err) {
    res.status(500).json({ error: "PYQ error" });
  }
});
// ================= HISTORY =================
router.get("/history", auth, async (req, res) => {
  const chats = await Chat.find({ userId: req.userId }).sort({ createdAt: 1 });
  res.json(chats);
});

module.exports = router;