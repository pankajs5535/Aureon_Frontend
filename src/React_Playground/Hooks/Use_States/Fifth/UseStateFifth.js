import { useState } from "react";

export default function UseStateFifth() {
  const [form, setForm] = useState({ name: "", email: "", department: "Production" });
  const [submitted, setSubmitted] = useState(null);
  const change = e => setForm(current => ({ ...current, [e.target.name]: e.target.value }));
  return <section><h2>useState 05 - Controlled Form</h2>
    <input name="name" value={form.name} onChange={change} placeholder="Employee name" />
    <input name="email" value={form.email} onChange={change} placeholder="Email" />
    <select name="department" value={form.department} onChange={change}><option>Production</option><option>Warehouse</option><option>Quality</option></select>
    <button onClick={() => setSubmitted(form)}>Submit</button>
    {submitted && <p>Saved: {submitted.name} ({submitted.email}) - {submitted.department}</p>}
  </section>;
}
