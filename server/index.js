const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/auth");
const taskRoutes = require("./routes/tasks");
const noteRoutes = require("./routes/notes");
const aiRoutes = require("./routes/ai");
const sosRoutes = require("./routes/sos");

const statsRoutes = require("./routes/stats");



const app = express();

// ===== MIDDLEWARE =====
app.use(cors());
app.use(express.json());

// ===== DATABASE =====
mongoose.connect("mongodb://127.0.0.1:27017/student-os")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

// ===== ROUTES =====
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/notes", noteRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/sos", sosRoutes);
app.use("/api/stats", statsRoutes);
// ===== TEST ROUTE =====
app.get("/", (req, res) => {
  res.send("Server running");
});

// ===== START SERVER =====
app.listen(5000, () => console.log("Server started on 5000"));