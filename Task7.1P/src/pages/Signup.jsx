import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../firebase";
import { doc, setDoc } from "firebase/firestore";
export default function Signup() {
  const [name,     setName]     = useState("");
  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");
  const [confirm,  setConfirm]  = useState("");
  const [err,      setErr]      = useState("");
  const [loading,  setLoading]  = useState(false);
  const navigate = useNavigate();
  const submit = async (e) => {
    e.preventDefault();
    setErr("");

    if (password !== confirm) {
      setErr("Passwords r not the same");
      return;
    }
    setLoading(true);
    try {
      const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
      await setDoc(doc(db, "users", cred.user.uid), {
        uid: cred.user.uid,
        name: name.trim(),
        email: email.trim().toLowerCase(),
      });
      navigate("/login", { replace: true });
    } catch (e) {
      const c = e.code || "";
      if (c.includes("email-already-in-use")) setErr("Email already is registered");
      else if (c.includes("invalid-email")) setErr("Enter a valid email");
      else setErr("Sign up failed.");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="container card">
      <h2>Create a DEV@Deakin Account</h2>
      <form onSubmit={submit} className="form">
        <label>Name</label>
        <input value={name} onChange={(e)=>setName(e.target.value)} required />
        <label>Email</label>
        <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} required />
        <label>Password</label>
        <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} required />
        <label>Confirm password</label>
        <input type="password" value={confirm} onChange={(e)=>setConfirm(e.target.value)} required />
        {err && <div className="error">{err}</div>}
        <button disabled={loading} type="submit">
          {loading ? "Creating…" : "Create"}
        </button>
      </form>
      <div className="muted">
      </div>
    </div>
  );
}
