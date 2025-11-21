import React, { useEffect, useState } from "react";
import api from "../api";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const load = async () => {
      const { data } = await api.get("/admin/overview");
      setStats(data);
    };
    load();
  }, []);

  if (!stats) return <p>Loading...</p>;

  return (
    <div className="grid">
      <div className="card">
        <h3>Total Users</h3>
        <p className="big">{stats.totalUsers}</p>
      </div>
      <div className="card">
        <h3>Active Trades</h3>
        <p className="big">{stats.totalActiveTrades}</p>
      </div>
      <div className="card">
        <h3>System Balance</h3>
        <p className="big">{stats.totalSystemBalance}</p>
      </div>
      <div className="card">
        <h3>Today's PnL</h3>
        <p className={big ${stats.dailyPnl >= 0 ? "green" : "red"}}>
          {stats.dailyPnl}
        </p>
      </div>
    </div>
  );
}