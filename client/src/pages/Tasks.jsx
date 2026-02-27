import { useState, useEffect } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  const token = localStorage.getItem("token");

  const fetchTasks = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/tasks",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setTasks(res.data);
    } catch (err) {
      console.log("Fetch error:", err.response?.data);
    }
  };

  const addTask = async () => {
    if (!input) return;

    await axios.post(
      "http://localhost:5000/api/tasks",
      { title: input },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    setInput("");
    fetchTasks();
  };

  const toggleTask = async (id) => {
    await axios.put(
      `http://localhost:5000/api/tasks/${id}`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await axios.delete(
      `http://localhost:5000/api/tasks/${id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    fetchTasks();
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div style={{ flex: 1, padding: "30px", background:"#0f172a", color:"white", height:"100vh" }}>
        <h1>Tasks</h1>

        <div style={{ marginBottom: "20px" }}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter task"
            style={{ padding: "10px", width: "300px" }}
          />
          <button onClick={addTask} style={{ marginLeft: "10px", padding:"10px" }}>
            Add
          </button>
        </div>

        {tasks.map((t) => (
          <div
            key={t._id}
            style={{
              background:"#1e293b",
              padding:"10px",
              marginBottom:"10px",
              borderRadius:"8px",
              display:"flex",
              justifyContent:"space-between",
              alignItems:"center"
            }}
          >
            <div style={{ display:"flex", alignItems:"center", gap:"10px" }}>
              <input
                type="checkbox"
                checked={t.completed}
                onChange={() => toggleTask(t._id)}
              />

              <span
                style={{
                  textDecoration: t.completed ? "line-through" : "none",
                }}
              >
                {t.title}
              </span>
            </div>

            <button
              onClick={() => deleteTask(t._id)}
              style={{
                background:"red",
                color:"white",
                border:"none",
                padding:"5px 10px",
                borderRadius:"6px"
              }}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}