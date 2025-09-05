import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      navigate("/", { replace: true });
    } catch (e) {
      const c = e.code || "";
      if (c.includes("user-not-found") || c.includes("wrong-password")) setErr("Invalid email or password.");
      else setErr("Login failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container card" style={{ position: "relative" }}>
      {}
<Link
  to="/signup"
  className="btn linkbtn"
  style={{ position: "absolute", top: 34, left: 402, color: "red" }}
>
  Sign up
  </Link>

      <h2 style={{ marginTop: 0 }}>Login</h2>

      <form onSubmit={submit} className="form">
        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
          required
        />

        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
          required
        />

        {err && <div className="error">{err}</div>}

        <button disabled={loading} type="submit">
          {loading ? "Logging in…" : "Login"}
        </button>
      </form>
    </div>
  );
}
