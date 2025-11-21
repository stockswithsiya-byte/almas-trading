import React, { useState } from "react";

export default function Login({ auth }) {
  const { login, loading } = auth;
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const handleSubmit = async e => {
    e.preventDefault();
    const res = await login(email, password);
    if (!res.success) setMsg(res.message);
  };

  return (
    <div className="card">
      <h2>Login to Almas</h2>
      {msg && <p className="error">{msg}</p>}
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Email"
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
        <input
          placeholder="Password"
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />
        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
}