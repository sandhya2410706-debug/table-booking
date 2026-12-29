import { useState } from "react";
import Book from "./Book.jsx";

const API = "http://localhost:5000/api";

export default function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [isSignup, setIsSignup] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setError("");
    try {
      const res = await fetch(`${API}/auth/${isSignup ? "register" : "login"}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) return setError(data.error);
      localStorage.setItem("token", data.token);
      setToken(data.token);
    } catch {
      setError("Cannot reach the server");
    }
  }

  function logout() {
    localStorage.removeItem("token");
    setToken(null);
  }

    if (token) {
    return (
      <main>
        <Book token={token} logout={logout} />
      </main>
    );
  }
  return (
    <main>
      <h1>{isSignup ? "Sign up" : "Log in"}</h1>
      <form onSubmit={submit}>
        {isSignup && <input name="name" placeholder="Name" onChange={change} required />}
        <input name="email" type="email" placeholder="Email" onChange={change} required />
        <input name="password" type="password" placeholder="Password" onChange={change} required />
        <button>{isSignup ? "Create account" : "Log in"}</button>
      </form>
      {error && <p className="error">{error}</p>}
      <button className="link" onClick={() => setIsSignup(!isSignup)}>
        {isSignup ? "Have an account? Log in" : "New here? Sign up"}
      </button>
    </main>
  );
}