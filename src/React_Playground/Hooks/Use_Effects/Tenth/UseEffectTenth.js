import { useEffect, useState } from "react";

export default function UseEffectTenth() {
  const [records, setRecords] = useState([]); const [status, setStatus] = useState("Loading");
  useEffect(() => { const controller = new AbortController(); fetch("https://dummyjson.com/users?limit=8", { signal: controller.signal }).then(r => { if (!r.ok) throw new Error("Server returned an error"); return r.json(); }).then(d => { setRecords(d.users); setStatus("Success"); }).catch(e => { if (e.name !== "AbortError") setStatus(e.message); }); return () => controller.abort(); }, []);
  return <section><h2>useEffect 10 - API Status Handling</h2><p>Status: {status}</p><ul>{records.map(u => <li key={u.id}>{u.firstName} {u.lastName} - {u.email}</li>)}</ul></section>;
}
