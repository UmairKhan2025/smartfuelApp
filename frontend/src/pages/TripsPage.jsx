import { useEffect, useState } from "react";
import { api } from "../api/client";

const TripsPage = () => {
  const [rows, setRows] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [route, setRoute] = useState(null);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState({ vehicleId: "", start: "", destination: "", crisisMode: false });

  const load = async () => {
    try {
      const [t, v] = await Promise.all([api("/trips"), api("/vehicles")]);
      setRows(t);
      setVehicles(v);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);
    try {
      const data = await api("/trips", { method: "POST", body: JSON.stringify(form) });
      setRoute(data.route);
      setForm({ vehicleId: "", start: "", destination: "", crisisMode: false });
      await load();
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="grid">
      <form className="card form-card" onSubmit={submit}>
        <h3>Plan Trip</h3>
        {error && <p className="form-error">{error}</p>}

        <div className="form-grid">
          <select value={form.vehicleId} onChange={(e) => setForm({ ...form, vehicleId: e.target.value })}>
            <option value="">Select Vehicle</option>
            {vehicles.map((v) => <option key={v._id} value={v._id}>{v.name}</option>)}
          </select>

          <input placeholder="Start" value={form.start} onChange={(e) => setForm({ ...form, start: e.target.value })} />

          <div className="destination-row">
            <input placeholder="Destination" value={form.destination} onChange={(e) => setForm({ ...form, destination: e.target.value })} />
            <label className="check-inline"><input type="checkbox" checked={form.crisisMode} onChange={(e) => setForm({ ...form, crisisMode: e.target.checked })} /> Crisis mode</label>
          </div>

          <button type="submit" className="action-btn optimize-btn" disabled={isSubmitting}>
            {isSubmitting ? "Calculating..." : "Optimize"}
          </button>
        </div>
      </form>

      <article className="card full">
        <h3>Trips</h3>

        {rows.map((r) => (
          <div key={r._id} className="trip-summary">
            <div className="trip-header">
              <span>{r.start}</span>
              <span className="arrow">→</span>
              <span>{r.destination}</span>
            </div>
            <div className="trip-metrics">
              <div><strong>{r.distanceKm}</strong><small>km</small></div>
              <div><strong>{r.estimatedFuelLiters}</strong><small>L fuel</small></div>
              <div><strong>{r.estimatedTravelTimeMinutes}</strong><small>min</small></div>
            </div>
            <p className="trip-note">{r.crisisRecommendation}</p>
          </div>
        ))}

        {route && (
          <div className="route-card">
            <h4>Suggested route</h4>
            <div className="route-steps">
              {route.points.map((point, index) => (
                <div key={`${point.label}-${index}`} className="route-step">
                  <span className="route-badge">{point.label}</span>
                  <strong>{point.name}</strong>
                </div>
              ))}
            </div>
          </div>
        )}
      </article>
    </section>
  );
};

export default TripsPage;
