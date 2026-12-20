import { useState } from "react";

export default function UseStateTenth() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const records = [{ id: 1, name: "Laptop", category: "Electronics" }, { id: 2, name: "Chair", category: "Furniture" }, { id: 3, name: "Mouse", category: "Electronics" }];
  const visible = records.filter(r => r.name.toLowerCase().includes(query.toLowerCase()) && (category === "All" || r.category === category));
  return <section><h2>useState 10 - Search and Filter State</h2>
    <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search inventory" />
    <select value={category} onChange={e => setCategory(e.target.value)}><option>All</option><option>Electronics</option><option>Furniture</option></select>
    <ul>{visible.map(r => <li key={r.id}>{r.name} - {r.category}</li>)}</ul>
  </section>;
}
