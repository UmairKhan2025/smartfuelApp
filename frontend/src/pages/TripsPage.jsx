import { useEffect, useState } from "react";
import { api } from "../api/client";

const TripsPage = () => {
  const [rows, setRows] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [route, setRoute] = useState(null);
  const [form, setForm] = useState({ vehicleId: "", start: "", destination: "", crisisMode: false });

  const load = async () => {
    const [t, v] = await Promise.all([api("/trips"), api("/vehicles")]);
    setRows(t); setVehicles(v);
  };

  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    const data = await api("/trips", { method: "POST", body: JSON.stringify(form) });
    setRoute(data.route);
    setForm({ vehicleId: "", start: "", destination: "", crisisMode: false });
    load();
  };

  return (
    <section className="grid">
      <form className="card" onSubmit={submit}>
        <h3>Plan Trip</h3>
        <select value={form.vehicleId} onChange={(e) => setForm({ ...form, vehicleId: e.target.value })}>
          <option value="">Select Vehicle</option>
          {vehicles.map((v) => <option key={v._id} value={v._id}>{v.name}</option>)}
        </select>
        <input placeholder="Start" value={form.start} onChange={(e) => setForm({ ...form, start: e.target.value })} />
        <input placeholder="Destination" value={form.destination} onChange={(e) => setForm({ ...form, destination: e.target.value })} />
        <label><input type="checkbox" checked={form.crisisMode} onChange={(e) => setForm({ ...form, crisisMode: e.target.checked })} /> Crisis mode</label>
        <button>Optimize</button>
      </form>
      <article className="card full">
        <h3>Trips</h3>
        {rows.map((r) => <p key={r._id}>{r.start} to {r.destination} | {r.distanceKm} km | {r.estimatedFuelLiters} L | {r.estimatedTravelTimeMinutes} min | {r.crisisRecommendation}</p>)}
        {route && <pre className="mapbox">{JSON.stringify(route, null, 2)}</pre>}
      </article>
    </section>
  );
};

export default TripsPage;
