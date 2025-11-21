import React, { useEffect, useState } from "react";
import api from "../api";

export default function TradesHistory() {
  const [trades, setTrades] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const { data } = await api.get("/trades");
      setTrades(data);
      setLoading(false);
    };
    load();
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div className="card">
      <h3>All Trades</h3>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Pair</th>
            <th>Type</th>
            <th>Amt</th>
            <th>Status</th>
            <th>PnL</th>
          </tr>
        </thead>
        <tbody>
          {trades.map(t => (
            <tr key={t.id}>
              <td>{t.id}</td>
              <td>{t.pair}</td>
              <td>{t.type}</td>
              <td>{t.amount}</td>
              <td>{t.status}</td>
              <td className={t.pnl >= 0 ? "green" : "red"}>{t.pnl}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}