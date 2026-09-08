import { useEffect, useState } from "react";
import { api } from "../api/client";

const AdminPage = () => {
  const [users, setUsers] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [q, setQ] = useState({ reg: "", user: "" });

  const load = () => {
    api("/admin/users").then(setUsers).catch(() => setUsers([]));
    api(`/admin/vehicles?registrationNumber=${encodeURIComponent(q.reg)}&user=${q.user}`).then(setVehicles).catch(() => setVehicles([]));
  };

  useEffect(() => { load(); }, []);

  const search = () => { api(`/admin/vehicles?registrationNumber=${encodeURIComponent(q.reg)}&user=${q.user}`).then(setVehicles); };

  const removeUser = async (id) => { await api(`/admin/users/${id}`, { method: "DELETE" }); load(); };
  const removeVehicle = async (id) => { await api(`/admin/vehicles/${id}`, { method: "DELETE" }); load(); };

  return (
    <section className="grid">
      <article className="card full">
        <h3>Users</h3>
        {users.map((u) => (
          <div key={u._id} className="row">
            <span>{u.name} | {u.email} | {u.contactNumber} | {u.role}</span>
            <button onClick={() => removeUser(u._id)}>Delete</button>
          </div>
        ))}
      </article>

      <article className="card full">
        <h3>Vehicles</h3>
        <div className="row">
          <input placeholder="Registration" value={q.reg} onChange={(e) => setQ({ ...q, reg: e.target.value })} />
          <input placeholder="Owner Name or User ID" value={q.user} onChange={(e) => setQ({ ...q, user: e.target.value })} />
          <button onClick={search}>Search</button>
        </div>
        {vehicles.map((v) => (
          <div key={v._id} className="row">
            <span>{v.name} | {v.registrationNumber} | {v.manufacturer} | {v.modelYear} | {v.fuelType} | Owner: {v.userId?.name}</span>
            <button onClick={() => removeVehicle(v._id)}>Delete</button>
          </div>
        ))}
      </article>
    </section>
  );
};

export default AdminPage;
