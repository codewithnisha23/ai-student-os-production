import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";

export default function Dashboard() {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);

  const token = localStorage.getItem("token");

  const fetchTasks = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/tasks",
        {
          headers: { Authorization: token }
        }
      );
      setTasks(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const pending = total - completed;
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div style={{ flex: 1, padding: 30 }}>
        <h1>Student Dashboard</h1>

        {/* TASK ANALYSIS */}
        <div style={styles.grid}>
          <div style={styles.card}>
            <h3>Total Tasks</h3>
            <h2>{total}</h2>
          </div>

          <div style={styles.card}>
            <h3>Completed</h3>
            <h2 style={{ color: "lime" }}>{completed}</h2>
          </div>

          <div style={styles.card}>
            <h3>Pending</h3>
            <h2 style={{ color: "orange" }}>{pending}</h2>
          </div>

          <div style={styles.card}>
            <h3>Progress</h3>
            <h2>{percentage}%</h2>
          </div>
        </div>

        {/* SOS CARD */}
        <div style={styles.sosCard}>
          <h2>🚨 Exam Tomorrow?</h2>
          <p>Generate 24hr emergency plan</p>

          <button
            style={styles.btn}
            onClick={() => navigate("/sos")}
          >
            Open SOS Mode
          </button>
        </div>

      </div>
    </div>
  );
}

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: 20,
    marginBottom: 40
  },
  card: {
    background: "#1e293b",
    padding: 20,
    borderRadius: 12,
    color: "white"
  },
  sosCard: {
    background: "#1e293b",
    padding: 30,
    borderRadius: 12,
    color: "white",
    maxWidth: 500
  },
  btn: {
    padding: 12,
    marginTop: 15,
    background: "red",
    color: "white",
    border: "none",
    borderRadius: 6
  }
};