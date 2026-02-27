import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const signup = async () => {
    try {
      await axios.post(
        "http://localhost:5000/api/auth/signup",
        { email, password }
      );

      alert("Account created");
      window.location.href = "/login";

    } catch {
      alert("User exists");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>Create Account</h2>

        <input
          placeholder="Email"
          style={styles.input}
          value={email}
          onChange={e => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          style={styles.input}
          value={password}
          onChange={e => setPassword(e.target.value)}
        />

        <button style={styles.button} onClick={signup}>
          Signup
        </button>

        <p>
          Already have account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#0f172a"
  },
  card: {
    background: "#1e293b",
    padding: 30,
    borderRadius: 10,
    width: 300,
    color: "white"
  },
  input: {
    width: "100%",
    padding: 10,
    marginTop: 10
  },
  button: {
    width: "100%",
    padding: 10,
    marginTop: 15,
    background: "#3b82f6",
    color: "white",
    border: "none"
  }
};