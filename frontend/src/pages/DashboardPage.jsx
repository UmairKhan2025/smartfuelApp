import { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { api } from "../api/client";

const DashboardPage = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    api("/dashboard").then(setData).catch(console.error);
  }, []);

  if (!data) return <p>Loading dashboard...</p>;

  const vehicleChart = Object.entries(data.charts.perVehicle).map(([name, fuel]) => ({ name, fuel }));

  return (
    <section className="grid">
      <article className="card"><h3>Total Cost</h3><p>{data.totals.totalCost.toFixed(2)}</p></article>
      <article className="card"><h3>Total Liters</h3><p>{data.totals.totalLiters.toFixed(2)}</p></article>
      <article className="card"><h3>Trips</h3><p>{data.totals.tripCount}</p></article>
      <article className="card full">
        <h3>Per-Vehicle Fuel Consumption</h3>
        <div style={{ width: "100%", height: 240 }}>
          <ResponsiveContainer>
            <BarChart data={vehicleChart}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="fuel" fill="#14532d" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </article>
      <article className="card full">
        <h3>Alerts</h3>
        {data.alerts.length ? data.alerts.map((a, i) => <p key={i}>{a}</p>) : <p>No alerts.</p>}
      </article>
    </section>
  );
};

export default DashboardPage;
