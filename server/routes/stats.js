const express = require("express");
const router = express.Router();
const Task = require("../models/Task");
const auth = require("../middleware/auth");

router.get("/", auth, async (req, res) => {
  const tasks = await Task.find({ userId: req.userId });

  const completed = tasks.filter(t => t.completed).length;

  res.json({
    total: tasks.length,
    completed,
    pending: tasks.length - completed
  });
});

module.exports = router;