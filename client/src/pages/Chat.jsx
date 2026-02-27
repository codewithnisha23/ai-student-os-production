import Sidebar from "../components/Sidebar";
import ChatUI from "../ChatUI";

export default function Chat() {
  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <Sidebar />
      <div style={{ flex: 1, background: "#0f172a", color: "white" }}>
        <ChatUI />
      </div>
    </div>
  );
}