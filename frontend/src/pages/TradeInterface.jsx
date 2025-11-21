import React, { useState } from "react";
import api from "../api";
import TradingViewChart from "../components/TradingViewChart";

const PAIRS = [
  { label: "EUR/USD", symbol: "FX:EURUSD" },
  { label: "GBP/USD", symbol: "FX:GBPUSD" },
  { label: "USD/JPY", symbol: "FX:USDJPY" }
];

export default function TradeInterface() {
  const [pair, setPair] = useState(PAIRS[0]);
  const [type, setType] = useState("buy");
  const [amount, setAmount] = useState(100);
  const [sl, setSl] = useState("");
  const [tp, setTp] = useState("");
  const [msg, setMsg] = useState("");
  const [confirm, setConfirm] = useState(false);
  const [loading, setLoading] = useState(false);

  const placeOrder = async () => {
    setLoading(true);
    try {
      const { data } = await api.post("/trades", {
        pair: pair.label,
        type,
        amount: Number(amount),
        stopLoss: sl || null,
        takeProfit: tp || null
      });
      setMsg(Trade opened: #${data.trade.id});
    } catch (err) {
      setMsg(err.response?.data?.message || "Error placing order");
    } finally {
      setLoading(false);
      setConfirm(false);
    }
  };

  return (
    <div className="trade-layout">
      <div className="card chart-card">
        <div className="flex-row">
          <select
            value={pair.label}
            onChange={e =>
              setPair(PAIRS.find(p => p.label === e.target.value) || PAIRS[0])
            }
          >
            {PAIRS.map(p => (
              <option key={p.label}>{p.label}</option>
            ))}
          </select>
        </div>
        <TradingViewChart symbol={pair.symbol} />
      </div>

      <div className="card trade-form-card">
        <h3>Place Trade</h3>
        {msg && <p className="info">{msg}</p>}
        <label>Type</label>
        <div className="flex-row">
          <button
            className={type === "buy" ? "active" : ""}
            onClick={() => setType("buy")}
          >
            Buy
          </button>
          <button
            className={type === "sell" ? "active" : ""}
            onClick={() => setType("sell")}
          >
            Sell
          </button>
        </div>

        <label>Amount (USD)</label>
        <input
          type="number"
          value={amount}
          onChange={e => setAmount(e.target.value)}
        />

        <label>Stop Loss</label>
        <input value={sl} onChange={e => setSl(e.target.value)} />

        <label>Take Profit</label>
        <input value={tp} onChange={e => setTp(e.target.value)} />

        <button onClick={() => setConfirm(true)} disabled={loading}>
          {loading ? "Placing..." : "Place Order"}
        </button>

        {confirm && (
          <div className="modal">
            <div className="modal-content">
              <h4>Confirm Trade</h4>
              <p>
                {type.toUpperCase()} {pair.label} with {amount} USD?
              </p>
              <div className="flex-row">
                <button onClick={placeOrder}>Confirm</button>
                <button onClick={() => setConfirm(false)}>Cancel</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}