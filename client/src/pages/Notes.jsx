import { useState, useEffect } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";

export default function Notes() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const fetchNotes = async () => {
    const res = await axios.get("http://localhost:5000/api/notes");
    setNotes(res.data);
  };

  const addNote = async () => {
    if (!title || !content) return;

    await axios.post("http://localhost:5000/api/notes", {
      title,
      content,
    });

    setTitle("");
    setContent("");
    fetchNotes();
  };

  const deleteNote = async (id) => {
    await axios.delete(`http://localhost:5000/api/notes/${id}`);
    fetchNotes();
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div style={{ flex: 1, padding: "30px", background:"#0f172a", color:"white", minHeight:"100vh" }}>
        <h1>Notes</h1>

        <div style={{ marginBottom: "20px" }}>
          <input
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{ padding: "10px", marginRight: "10px" }}
          />

          <input
            placeholder="Content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            style={{ padding: "10px", marginRight: "10px", width:"300px" }}
          />

          <button onClick={addNote} style={{ padding:"10px" }}>
            Add Note
          </button>
        </div>

        {notes.map((n) => (
          <div
            key={n._id}
            style={{
              background:"#1e293b",
              padding:"15px",
              marginBottom:"10px",
              borderRadius:"8px"
            }}
          >
            <h3>{n.title}</h3>
            <p>{n.content}</p>

            <button
              onClick={() => deleteNote(n._id)}
              style={{ background:"red", color:"white", border:"none", padding:"5px 10px", borderRadius:"6px" }}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}