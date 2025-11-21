import React, { useEffect, useRef } from "react";

export default function TradingViewChart({ symbol = "FX:EURUSD" }) {
  const container = useRef(null);

  useEffect(() => {
    if (!container.current) return;

    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js";
    script.type = "text/javascript";
    script.async = true;
    script.innerHTML = JSON.stringify({
      autosize: true,
      symbol,
      interval: "15",
      timezone: "Etc/UTC",
      theme: "light",
      style: "1",
      locale: "en",
      hide_top_toolbar: false,
      hide_legend: false,
      allow_symbol_change: true,
      container_id: "tradingview_almas"
    });
    container.current.innerHTML = "";
    container.current.appendChild(script);
  }, [symbol]);

  return (
    <div className="chart-wrapper">
      <div
        id="tradingview_almas"
        ref={container}
        style={{ width: "100%", height: "100%" }}
      />
    </div>
  );
}