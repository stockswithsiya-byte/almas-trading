import React, { useEffect, useState } from "react";
import api from "../api";

export default function UserDashboard({ user }) {
  const [openTrades, setOpenTrades] = useState([]);
  const [closedTrades, setClosedTrades] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const { data } = await api.get("/trades");
      setOpenTrades(data.filter(t => t.status === "open"));
      setClosedTrades(data.filter(t => t.status === "closed"));
      setLoading(false);
    };
    load();
  }, []);

  const totalPnl = closedTrades.reduce((s, t) => s + t.pnl, 0);

  return (
    <div>
      <h2>Welcome, {user.name}</h2>
      <div className="grid">
        <div className="card">
          <h3>Wallet Balance (USD)</h3>
          <p className="big">{user.walletBalance}</p>
        </div>
        <div className="card">
          <h3>Open Trades</h3>
          <p className="big">{openTrades.length}</p>
        </div>
        <div className="card">
          <h3>Total PnL (Closed)</h3>
          <p className={big ${totalPnl >= 0 ? "green" : "red"}}>{totalPnl}</p>
        </div>
      </div>

      <div className="card">
        <h3>Recent Closed Trades</h3>
        {loading ? (
          <p>Loading...</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Pair</th>
                <th>Type</th>
                <th>Amt</th>
                <th>PnL</th>
              </tr>
            </thead>
            <tbody>
              {closedTrades.slice(0, 5).map(t => (
                <tr key={t.id}>
                  <td>{t.pair}</td>
                  <td>{t.type}</td>
                  <td>{t.amount}</td>
                  <td className={t.pnl >= 0 ? "green" : "red"}>{t.pnl}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}