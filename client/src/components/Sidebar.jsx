import { Link, useNavigate } from "react-router-dom";
import { logout } from "../utils/auth";
import { useContext } from "react";
import { UserContext } from "../context/UserContext";

export default function Sidebar() {
  const { user } = useContext(UserContext);
  const navigate = useNavigate();

  const goSOS = () => {
    navigate("/sos");
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div style={styles.sidebar}>
      <h2>🎓 Student OS</h2>

      {/* PROFILE */}
      {user && (
        <div style={styles.profile}>
          <div style={styles.avatar}>
            {user.email?.[0]?.toUpperCase()}
          </div>
          <p>{user.email}</p>
        </div>
      )}

      {/* 🚨 SOS BUTTON */}
      <button onClick={goSOS} style={styles.sosBtn}>
        🚨 SOS Mode
      </button>

      {/* NAV LINKS */}
      <Link style={styles.link} to="/">Dashboard</Link>
      <Link style={styles.link} to="/chat">AI Assistant</Link>
      <Link style={styles.link} to="/tasks">Tasks</Link>
      <Link style={styles.link} to="/notes">Notes</Link>
      <Link style={styles.link} to="/exam-tools">
  📚 Exam Tools
</Link>
      {/* LOGOUT */}
      <button onClick={handleLogout} style={styles.logout}>
        Logout
      </button>
    </div>
  );
}

const styles = {
  sidebar: {
    width: 230,
    background: "#020617",
    color: "white",
    height: "100vh",
    padding: 20,
    display: "flex",
    flexDirection: "column"
  },
  profile: {
    marginBottom: 20,
    padding: 10,
    background: "#1e293b",
    borderRadius: 8
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: "50%",
    background: "#3b82f6",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold"
  },
  link: {
    color: "white",
    marginTop: 15,
    textDecoration: "none"
  },
  sosBtn: {
    background: "red",
    color: "white",
    padding: 10,
    marginBottom: 15,
    border: "none",
    borderRadius: 6,
    cursor: "pointer"
  },
  logout: {
    marginTop: "auto",
    padding: 10,
    background: "red",
    color: "white",
    border: "none",
    borderRadius: 6
  }
};