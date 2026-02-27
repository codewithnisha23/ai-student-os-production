import { Routes, Route } from "react-router-dom";
import useTaskReminder from "./hooks/useTaskReminder";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import ChatUI from "./pages/ChatUI";
import Tasks from "./pages/Tasks";
import Notes from "./pages/Notes";
import SOS from "./pages/SOS";
import ExamTools from "./pages/ExamTools";

export default function App() {

  // 🔔 TASK REMINDER HOOK
  useTaskReminder();

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      <Route path="/" element={<Dashboard />} />
      <Route path="/chat" element={<ChatUI />} />
      <Route path="/tasks" element={<Tasks />} />
      <Route path="/notes" element={<Notes />} />
      <Route path="/sos" element={<SOS />} />
      <Route path="/exam-tools" element={<ExamTools />} />
      </Routes>
  );
}