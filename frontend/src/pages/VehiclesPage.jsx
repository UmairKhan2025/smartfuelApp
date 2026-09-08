import { useEffect, useState } from "react";
import { api } from "../api/client";

const emptyVehicleForm = { name: "", registrationNumber: "", manufacturer: "", modelYear: "", fuelType: "Petrol", fuelEfficiencyKmPerLiter: "", tankCapacityLiters: "" };

const VehiclesPage = () => {
  const [rows, setRows] = useState([]);
  const [form, setForm] = useState(emptyVehicleForm);
  const [editingId, setEditingId] = useState(null);

  const load = () => api("/vehicles").then(setRows);
  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    const payload = { ...form, fuelEfficiencyKmPerLiter: Number(form.fuelEfficiencyKmPerLiter), tankCapacityLiters: Number(form.tankCapacityLiters), modelYear: form.modelYear ? Number(form.modelYear) : null };
    if (editingId) {
      await api(`/vehicles/${editingId}`, { method: "PUT", body: JSON.stringify(payload) });
      setEditingId(null);
    } else {
      await api("/vehicles", { method: "POST", body: JSON.stringify(payload) });
    }
    setForm(emptyVehicleForm);
    load();
  };

  const remove = async (id) => { await api(`/vehicles/${id}`, { method: "DELETE" }); load(); };

  return (
    <section className="grid">
      <form className="card vehicle-form-card" onSubmit={submit}>
        <h3>{editingId ? "Edit Vehicle" : "Add Vehicle"}</h3>

        <div className="vehicle-form-grid">
          <input placeholder="Vehicle Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input placeholder="Registration Number" value={form.registrationNumber} onChange={(e) => setForm({ ...form, registrationNumber: e.target.value })} />
          <input placeholder="Manufacturer" value={form.manufacturer} onChange={(e) => setForm({ ...form, manufacturer: e.target.value })} />
          <input placeholder="Model Year" value={form.modelYear} onChange={(e) => setForm({ ...form, modelYear: e.target.value })} />

          <div className="vehicle-form-split">
            <select value={form.fuelType} onChange={(e) => setForm({ ...form, fuelType: e.target.value })}>
              <option>Petrol</option>
              <option>Diesel</option>
              <option>Electric</option>
            </select>
            <input placeholder="Km/L" value={form.fuelEfficiencyKmPerLiter} onChange={(e) => setForm({ ...form, fuelEfficiencyKmPerLiter: e.target.value })} />
          </div>

          <div className="vehicle-form-split tank-row">
            <input placeholder="Tank Capacity (L)" value={form.tankCapacityLiters} onChange={(e) => setForm({ ...form, tankCapacityLiters: e.target.value })} />
            <button type="submit" className="vehicle-submit-btn">{editingId ? "Save" : "Add"}</button>
          </div>
        </div>
      </form>
      <article className="card full">
        <h3>Vehicles</h3>
        {rows.map((v) => (
          <div key={v._id} className="row">
            <span>
              {v.name} | {v.registrationNumber} | {v.manufacturer} | {v.modelYear} | {v.fuelType} | {v.fuelEfficiencyKmPerLiter} km/L | Tank {v.tankCapacityLiters}L
            </span>
            <button onClick={() => { setEditingId(v._id); setForm({ name: v.name, registrationNumber: v.registrationNumber || "", manufacturer: v.manufacturer || "", modelYear: v.modelYear || "", fuelType: v.fuelType || "Petrol", fuelEfficiencyKmPerLiter: v.fuelEfficiencyKmPerLiter, tankCapacityLiters: v.tankCapacityLiters }); }}>Edit</button>
            <button onClick={() => remove(v._id)}>Delete</button>
          </div>
        ))}
      </article>
    </section>
  );
};

export default VehiclesPage;
