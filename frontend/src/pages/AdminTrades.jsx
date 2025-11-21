import React, { useEffect, useState } from "react";
import api from "../api";

export default function AdminTrades() {
  const [trades, setTrades] = useState([]);

  const load = async () => {
    const { data } = await api.get("/admin/trades");
    setTrades(data);
  };

  useEffect(() => {
    load();
  }, []);

  const forceClose = async trade => {
    await api.post(/admin/trades/${trade.id}/force-close);
    load();
  };

  return (
    <div className="card">
      <h3>All Trades</h3>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>User</th>
            <th>Pair</th>
            <th>Type</th>
            <th>Amt</th>
            <th>Status</th>
            <th>PnL</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {trades.map(t => (
            <tr key={t.id}>
              <td>{t.id}</td>
              <td>{t.userId}</td>
              <td>{t.pair}</td>
              <td>{t.type}</td>
              <td>{t.amount}</td>
              <td>{t.status}</td>
              <td className={t.pnl >= 0 ? "green" : "red"}>{t.pnl}</td>
              <td>
                {t.status === "open" && (
                  <button onClick={() => forceClose(t)}>Force Close</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}