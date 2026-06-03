import { useEffect, useState } from "react";
import { api } from "../api/client";

const BudgetsPage = () => {
  const [rows, setRows] = useState([]);
  const [month, setMonth] = useState("");
  const [amount, setAmount] = useState("");

  const load = () => api("/budgets").then(setRows);
  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    await api("/budgets", { method: "POST", body: JSON.stringify({ month, amount: Number(amount) }) });
    setMonth(""); setAmount("");
    load();
  };

  return (
    <section className="grid">
      <form className="card" onSubmit={submit}>
        <h3>Set Monthly Budget</h3>
        <input placeholder="YYYY-MM" value={month} onChange={(e) => setMonth(e.target.value)} />
        <input placeholder="Amount" value={amount} onChange={(e) => setAmount(e.target.value)} />
        <button>Save</button>
      </form>
      <article className="card full">
        <h3>Budget Records</h3>
        {rows.map((r) => <p key={r._id}>{r.month} | Limit {r.amount}</p>)}
      </article>
    </section>
  );
};

export default BudgetsPage;
