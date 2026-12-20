import { useEffect, useState } from "react";

export default function UseEffectNinth() {
  const [term, setTerm] = useState(""); const [result, setResult] = useState("");
  useEffect(() => { if (!term.trim()) { setResult(""); return; } const timer = setTimeout(() => setResult(`Searching inventory for: ${term}`), 500); return () => clearTimeout(timer); }, [term]);
  return <section><h2>useEffect 09 - Debounced Search</h2><input value={term} onChange={e => setTerm(e.target.value)} placeholder="Type to search" /><p>{result || "Enter a search term."}</p></section>;
}
