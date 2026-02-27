const express = require("express");
const router = express.Router();
const Task = require("../models/Task");
const auth = require("../middleware/auth");

// GET tasks
router.get("/", auth, async (req, res) => {
  const tasks = await Task.find({ userId: req.userId }).sort({ createdAt: -1 });
  res.json(tasks);
});

// ADD task
router.post("/", auth, async (req, res) => {
  const task = await Task.create({
    title: req.body.title,
    completed: false,
    userId: req.userId,
  });
  res.json(task);
});

router.post("/", auth, async (req, res) => {
  const { title, dueDate } = req.body;

  const task = await Task.create({
    title,
    completed: false,
    userId: req.userId,
    dueDate
  });

  res.json(task);
});
// TOGGLE
router.put("/:id", auth, async (req, res) => {
  const task = await Task.findById(req.params.id);
  task.completed = !task.completed;
  await task.save();
  res.json(task);
});

// DELETE
router.delete("/:id", auth, async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ msg: "deleted" });
});

module.exports = router;