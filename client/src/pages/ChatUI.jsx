import { useState, useEffect } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";

export default function ChatUI() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const token = localStorage.getItem("token");

  // LOAD HISTORY
  const loadHistory = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/ai/history",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessages(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadHistory();
  }, []);

  // SEND MESSAGE
  const sendMessage = async () => {
    if (!input) return;

    const userMsg = { role: "user", content: input };
    setMessages(prev => [...prev, userMsg]);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/ai/chat",
        { message: input },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // 🔥 IMPORTANT FIX
      const aiMsg = {
        role: "assistant",
        content: res.data.content
      };

      setMessages(prev => [...prev, aiMsg]);
      setInput("");

    } catch (err) {
      alert("AI error");
    }
  };

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div style={{
        flex: 1,
        padding: 30,
        background: "#0f172a",
        color: "white",
        height: "100vh",
        overflowY: "auto"
      }}>
        <h1>AI Assistant</h1>

        {/* CHAT AREA */}
        <div style={{ marginBottom: 20 }}>
          {messages.map((m, i) => (
            <div key={i} style={{ marginBottom: 10 }}>
              <b style={{ color: m.role === "user" ? "#38bdf8" : "#4ade80" }}>
                {m.role}:
              </b>{" "}
              <span>{m.content}</span>
            </div>
          ))}
        </div>

        {/* INPUT */}
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Ask something..."
          style={{ padding: 10, width: 300 }}
        />

        <button
          onClick={sendMessage}
          style={{ marginLeft: 10, padding: 10 }}
        >
          Send
        </button>
      </div>
    </div>
  );
}