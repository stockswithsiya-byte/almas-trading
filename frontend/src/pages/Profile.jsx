import React, { useState } from "react";
import api from "../api";

export default function Profile({ user, setUser }) {
  const [name, setName] = useState(user.name);
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const handleSave = async () => {
    try {
      const { data } = await api.put("/me", {
        name,
        password: password || undefined
      });
      setMsg("Profile updated");
      setUser(prev => ({ ...prev, name: data.user.name }));
    } catch (err) {
      setMsg("Error updating profile");
    }
  };

  return (
    <div className="card">
      <h3>Profile Settings</h3>
      {msg && <p className="info">{msg}</p>}
      <label>Name</label>
      <input value={name} onChange={e => setName(e.target.value)} />
      <label>Email</label>
      <input value={user.email} disabled />
      <label>New Password (optional)</label>
      <input
        type="password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />
      <button onClick={handleSave}>Save</button>
    </div>
  );
}