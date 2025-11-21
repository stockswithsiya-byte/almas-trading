import React, { useEffect, useState } from "react";
import api from "../api";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);

  const load = async () => {
    const { data } = await api.get("/admin/users");
    setUsers(data);
  };

  useEffect(() => {
    load();
  }, []);

  const toggleActive = async user => {
    await api.put(/admin/users/${user.id}, { active: !user.active });
    load();
  };

  return (
    <div className="card">
      <h3>User Management</h3>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name / Email</th>
            <th>Wallet</th>
            <th>Active</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>
                {u.name}
                <br />
                <small>{u.email}</small>
              </td>
              <td>{u.walletBalance}</td>
              <td>{u.active ? "Yes" : "No"}</td>
              <td>
                <button onClick={() => toggleActive(u)}>
                  {u.active ? "Deactivate" : "Activate"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}