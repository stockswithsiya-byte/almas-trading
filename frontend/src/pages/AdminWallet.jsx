import React, { useEffect, useState } from "react";
import api from "../api";

export default function AdminWallet() {
  const [users, setUsers] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [amount, setAmount] = useState("");
  const [reason, setReason] = useState("");
  const [txs, setTxs] = useState([]);

  const load = async () => {
    const [usersRes, txRes] = await Promise.all([
      api.get("/admin/users"),
      api.get("/admin/wallet/transactions")
    ]);
    setUsers(usersRes.data);
    setTxs(txRes.data);
  };

  useEffect(() => {
    load();
  }, []);

  const submit = async () => {
    if (!selectedId || !amount) return;
    await api.post(/admin/wallet/${selectedId}, {
      amount: Number(amount),
      reason
    });
    setAmount("");
    setReason("");
    load();
  };

  return (
    <div className="grid">
      <div className="card">
        <h3>Manual Wallet Update</h3>
        <label>User</label>
        <select
          value={selectedId}
          onChange={e => setSelectedId(e.target.value)}
        >
          <option value="">Select user</option>
          {users.map(u => (
            <option key={u.id} value={u.id}>
              #{u.id} {u.name} ({u.walletBalance})
            </option>
          ))}
        </select>

        <label>Amount (+/-)</label>
        <input
          type="number"
          value={amount}
          onChange={e => setAmount(e.target.value)}
        />
        <label>Reason</label>
        <input
          value={reason}
          onChange={e => setReason(e.target.value)}
          placeholder="Deposit for demo account"
        />
        <button onClick={submit}>Submit</button>
      </div>

      <div className="card">
        <h3>Wallet Transactions</h3>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>User</th>
              <th>Amount</th>
              <th>Reason</th>
              <th>At</th>
            </tr>
          </thead>
          <tbody>
            {txs
              .slice()
              .reverse()
              .map(tx => (
                <tr key={tx.id}>
                  <td>{tx.id}</td>
                  <td>{tx.userId}</td>
                  <td>{tx.amount}</td>
                  <td>{tx.reason}</td>
                  <td>{new Date(tx.createdAt).toLocaleString()}</td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}