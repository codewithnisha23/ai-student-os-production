import { useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";
import jsPDF from "jspdf";

export default function SOS() {
  const [subject, setSubject] = useState("");
  const [days, setDays] = useState(1);
  const [topics, setTopics] = useState("");
  const [plan, setPlan] = useState("");

  const token = localStorage.getItem("token");

  const generatePlan = async () => {
    const res = await axios.post(
      "http://localhost:5000/api/ai/plan",
      { subject, days, topics },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    setPlan(res.data.plan);
  };

  // 📄 DOWNLOAD PDF
  const downloadPDF = () => {
    const doc = new jsPDF();
    const lines = doc.splitTextToSize(plan, 180);

    doc.text(`SOS Plan for ${subject}`, 10, 10);
    doc.text(lines, 10, 20);
    doc.save("exam-plan.pdf");
  };

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div style={styles.container}>
        <h1 style={styles.title}>🚨 Emergency Exam SOS</h1>

        <div style={styles.card}>
          <input
            placeholder="Subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            style={styles.input}
          />

          <input
            type="number"
            value={days}
            onChange={(e) => setDays(e.target.value)}
            style={styles.input}
          />

          <textarea
            placeholder="Enter topics (chapters, formulas, etc)"
            value={topics}
            onChange={(e) => setTopics(e.target.value)}
            style={styles.textarea}
          />

          <button onClick={generatePlan} style={styles.btn}>
            Generate SOS Plan
          </button>
        </div>

        {plan && (
          <div style={styles.planBox}>
            <h2>📘 Generated Plan</h2>
            <pre style={{ whiteSpace: "pre-wrap" }}>{plan}</pre>

            <button onClick={downloadPDF} style={styles.pdf}>
              Download PDF
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    flex: 1,
    padding: 30,
    background: "#0f172a",
    color: "white",
    height: "100vh",
    overflow: "auto"
  },
  title: {
    fontSize: 32,
    marginBottom: 20
  },
  card: {
    background: "#1e293b",
    padding: 20,
    borderRadius: 10,
    width: 400
  },
  input: {
    width: "100%",
    padding: 10,
    marginTop: 10
  },
  textarea: {
    width: "100%",
    padding: 10,
    marginTop: 10,
    height: 100
  },
  btn: {
    marginTop: 15,
    padding: 12,
    background: "red",
    color: "white",
    border: "none"
  },
  planBox: {
    marginTop: 30,
    background: "#020617",
    padding: 20,
    borderRadius: 10
  },
  pdf: {
    marginTop: 20,
    padding: 10,
    background: "#3b82f6",
    color: "white",
    border: "none"
  }
};