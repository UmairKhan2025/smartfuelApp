import { useEffect, useState } from "react";
import { api } from "../api/client";

const FuelRecordsPage = () => {
  const [rows, setRows] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [form, setForm] = useState({ vehicleId: "", date: "", quantityLiters: "", cost: "" });

  const load = async () => {
    const [r, v] = await Promise.all([api("/fuel-records"), api("/vehicles")]);
    setRows(r); setVehicles(v);
  };
  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    await api("/fuel-records", { method: "POST", body: JSON.stringify({ ...form, quantityLiters: Number(form.quantityLiters), cost: Number(form.cost) }) });
    setForm({ vehicleId: "", date: "", quantityLiters: "", cost: "" });
    load();
  };

  return (
    <section className="grid">
      <form className="card" onSubmit={submit}>
        <h3>Add Fuel Record</h3>
        <select value={form.vehicleId} onChange={(e) => setForm({ ...form, vehicleId: e.target.value })}>
          <option value="">Select Vehicle</option>
          {vehicles.map((v) => <option key={v._id} value={v._id}>{v.name}</option>)}
        </select>
        <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
        <input placeholder="Quantity (L)" value={form.quantityLiters} onChange={(e) => setForm({ ...form, quantityLiters: e.target.value })} />
        <input placeholder="Cost" value={form.cost} onChange={(e) => setForm({ ...form, cost: e.target.value })} />
        <button>Add</button>
      </form>
      <article className="card full">
        <h3>Fuel History</h3>
        {rows.map((r) => <p key={r._id}>{new Date(r.date).toLocaleDateString()} | {r.vehicleId?.name} | {r.quantityLiters}L | Cost {r.cost}</p>)}
      </article>
    </section>
  );
};

export default FuelRecordsPage;
