const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  title: String,
  completed: Boolean,
  userId: String,
  dueDate: Date
}, { timestamps: true });

module.exports = mongoose.model("Task", taskSchema);