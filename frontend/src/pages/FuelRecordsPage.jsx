import { useEffect, useState } from "react";
import { api } from "../api/client";

const FuelRecordsPage = () => {
  const [rows, setRows] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [form, setForm] = useState({ vehicleId: "", date: "", quantityLiters: "", cost: "" });
  const [error, setError] = useState("");

  const load = async () => {
    const [r, v] = await Promise.all([api("/fuel-records"), api("/vehicles")]);
    setRows(r); setVehicles(v);
  };
  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    setError("");

    const quantityLiters = Number(form.quantityLiters);
    const cost = Number(form.cost);
    if (!form.vehicleId || !form.date || quantityLiters <= 0 || cost < 0) {
      setError("Select a vehicle and enter a valid date, quantity, and cost.");
      return;
    }

    try {
      await api("/fuel-records", { method: "POST", body: JSON.stringify({ ...form, quantityLiters, cost }) });
      setForm({ vehicleId: "", date: "", quantityLiters: "", cost: "" });
      await load();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="grid">
      <form className="card form-card" onSubmit={submit}>
        <h3>Add Fuel Record</h3>
        {error && <p className="form-error">{error}</p>}

        <div className="form-grid">
          <div className="form-split">
            <select required value={form.vehicleId} onChange={(e) => setForm({ ...form, vehicleId: e.target.value })}>
              <option value="">Select Vehicle</option>
              {vehicles.map((v) => <option key={v._id} value={v._id}>{v.name}</option>)}
            </select>
            <input required type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
          </div>

          <input required min="0.01" type="number" step="0.01" placeholder="Quantity (L)" value={form.quantityLiters} onChange={(e) => setForm({ ...form, quantityLiters: e.target.value })} />

          <div className="form-split cost-row">
            <input required min="0" type="number" step="0.01" placeholder="Cost" value={form.cost} onChange={(e) => setForm({ ...form, cost: e.target.value })} />
            <button type="submit" className="action-btn">Add</button>
          </div>
        </div>
      </form>
      <article className="card full">
        <h3>Fuel History</h3>
        {rows.map((r) => <p key={r._id}>{new Date(r.date).toLocaleDateString()} | {r.vehicleId?.name} | {r.quantityLiters}L | Cost {r.cost}</p>)}
      </article>
    </section>
  );
};

export default FuelRecordsPage;
