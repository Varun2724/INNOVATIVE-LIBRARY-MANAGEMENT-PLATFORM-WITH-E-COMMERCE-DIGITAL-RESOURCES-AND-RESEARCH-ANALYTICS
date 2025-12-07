import { useEffect, useState } from "react";
import apiClient from "../apiClient";

export default function AnalyticsPanel() {
  const [data, setData] = useState(null);

  useEffect(() => {
    apiClient
      .get("/analytics/overview")
      .then((res) => setData(res.data))
      .catch(() => setData(null));
  }, []);

  return (
    <section id="analytics" className="section analytics">
      <h3>Research & Analytics Snapshot</h3>
      {!data && <p className="muted">Loading analytics…</p>}
      {data && (
        <>
          <div className="analytics-grid">
            <div className="pill">
              <span className="pill-label">Total titles</span>
              <span className="pill-value">{data.totalBooks}</span>
            </div>
            <div className="pill">
              <span className="pill-label">Store items</span>
              <span className="pill-value">{data.totalProducts}</span>
            </div>
            <div className="pill">
              <span className="pill-label">Sample revenue</span>
              <span className="pill-value">
                ₹{data.totalRevenue} {data.currency}
              </span>
            </div>
          </div>
          <p className="muted">
            Extend this section with circulation trends, category‑wise revenue, and
            user engagement analytics for a comprehensive research dashboard.
          </p>
        </>
      )}
    </section>
  );
}
