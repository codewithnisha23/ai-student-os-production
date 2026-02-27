import { useState, useContext } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { UserContext } from "../context/UserContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const context = useContext(UserContext);   // safe
  const setUser = context?.setUser;          // no crash

  const navigate = useNavigate();

  const login = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        { email, password }
      );

      // save token
      localStorage.setItem("token", res.data.token);

      // fetch user
      const userRes = await axios.get(
        "http://localhost:5000/api/auth/me",
        {
          headers: { Authorization: res.data.token },
        }
      );

      // save user
      localStorage.setItem("user", JSON.stringify(userRes.data));

      if (setUser) {
        setUser(userRes.data);
      }

      navigate("/");

    } catch (err) {
      console.log(err);
      alert("Login failed");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>Student OS Login</h2>

        <input
          placeholder="Email"
          style={styles.input}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          style={styles.input}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button style={styles.button} onClick={login}>
          Login
        </button>

        <p>
          No account? <Link to="/signup">Signup</Link>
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