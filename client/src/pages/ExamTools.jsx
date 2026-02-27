import { useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";

export default function ExamTools() {
  const [subject, setSubject] = useState("");
  const [topic, setTopic] = useState("");
  const [result, setResult] = useState("");
  const [title, setTitle] = useState("");

  const token = localStorage.getItem("token");

  const callAPI = async (type) => {
    try {
      let endpoint = "";

      if (type === "timetable") endpoint = "timetable";
      if (type === "mock") endpoint = "mocktest";
      if (type === "paper") endpoint = "questionpaper";
      if (type === "questions") endpoint = "pyq";

      const res = await axios.post(
        `http://localhost:5000/api/ai/${endpoint}`,
        { subject, topics: topic },   // 🔥 IMPORTANT: backend expects topics
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const data = res.data;
      console.log("API RESPONSE:", data); // debug

      // CLEAR OLD RESULT FIRST
      setResult("");

      if (type === "timetable") {
        setResult(data.timetable || "No timetable generated");
        setTitle("📅 TIMETABLE");
      }

      if (type === "mock") {
        setResult(data.test || "No mock test generated");
        setTitle("📝 MOCK TEST");
      }

      if (type === "paper") {
        setResult(data.paper || "No paper generated");
        setTitle("📄 QUESTION PAPER");
      }

      if (type === "questions") {
        setResult(data.pyq || "No questions generated");
        setTitle("⭐ MOST ASKED QUESTIONS");
      }

    } catch (err) {
      console.log(err);
      alert("Server error");
    }
  };

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div style={styles.container}>
        <h1 style={styles.heading}>📚 Exam Tools</h1>

        <div style={styles.inputBox}>
          <input
            placeholder="Subject (Physics)"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            style={styles.input}
          />

          <textarea
            placeholder="Topic (Laws of motion)"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            style={styles.textarea}
          />
        </div>

        <div style={styles.btnRow}>
          <button onClick={() => callAPI("timetable")} style={styles.btn}>
            🕒 Timetable
          </button>

          <button onClick={() => callAPI("mock")} style={styles.btn}>
            📝 Mock Test
          </button>

          <button onClick={() => callAPI("paper")} style={styles.btn}>
            📄 Question Paper
          </button>

          <button onClick={() => callAPI("questions")} style={styles.btn}>
            ⭐ Most Asked
          </button>
        </div>

        {result && (
          <div style={styles.resultCard}>
            <h2>{title}</h2>
            <pre style={styles.output}>{result}</pre>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    flex: 1,
    padding: 40,
    background: "#020617",
    color: "white",
    height: "100vh",
    overflow: "auto",
  },
  heading: {
    fontSize: 32,
    marginBottom: 20,
  },
  inputBox: {
    display: "flex",
    gap: 20,
    marginBottom: 20,
  },
  input: {
    padding: 10,
    width: 200,
    borderRadius: 6,
    border: "none",
  },
  textarea: {
    padding: 10,
    width: 300,
    height: 60,
    borderRadius: 6,
    border: "none",
  },
  btnRow: {
    display: "flex",
    gap: 10,
    marginBottom: 20,
  },
  btn: {
    padding: "10px 18px",
    border: "none",
    background: "#3b82f6",
    color: "white",
    borderRadius: 6,
    cursor: "pointer",
  },
  resultCard: {
    background: "#0f172a",
    padding: 20,
    borderRadius: 10,
    marginTop: 20,
    whiteSpace: "pre-wrap",
  },
  output: {
    whiteSpace: "pre-wrap",
    fontSize: 14,
    lineHeight: 1.5,
  },
};