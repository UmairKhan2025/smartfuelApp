import { useEffect, useState } from "react";
import { api } from "../api/client";

const VehiclesPage = () => {
  const [rows, setRows] = useState([]);
  const [form, setForm] = useState({ name: "", type: "Car", fuelEfficiencyKmPerLiter: "", tankCapacityLiters: "" });

  const load = () => api("/vehicles").then(setRows);
  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    await api("/vehicles", { method: "POST", body: JSON.stringify({ ...form, fuelEfficiencyKmPerLiter: Number(form.fuelEfficiencyKmPerLiter), tankCapacityLiters: Number(form.tankCapacityLiters) }) });
    setForm({ name: "", type: "Car", fuelEfficiencyKmPerLiter: "", tankCapacityLiters: "" });
    load();
  };

  const remove = async (id) => { await api(`/vehicles/${id}`, { method: "DELETE" }); load(); };

  return (
    <section className="grid">
      <form className="card" onSubmit={submit}>
        <h3>Add Vehicle</h3>
        <input placeholder="Vehicle Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input placeholder="Type" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} />
        <input placeholder="Km/L" value={form.fuelEfficiencyKmPerLiter} onChange={(e) => setForm({ ...form, fuelEfficiencyKmPerLiter: e.target.value })} />
        <input placeholder="Tank Capacity (L)" value={form.tankCapacityLiters} onChange={(e) => setForm({ ...form, tankCapacityLiters: e.target.value })} />
        <button>Add</button>
      </form>
      <article className="card full">
        <h3>Vehicles</h3>
        {rows.map((v) => (
          <div key={v._id} className="row">
            <span>{v.name} | {v.type} | {v.fuelEfficiencyKmPerLiter} km/L | Tank {v.tankCapacityLiters}L</span>
            <button onClick={() => remove(v._id)}>Delete</button>
          </div>
        ))}
      </article>
    </section>
  );
};

export default VehiclesPage;
