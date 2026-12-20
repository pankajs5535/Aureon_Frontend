import { useEffect, useState } from "react";

export default function UseEffectFifth() {
  const [query, setQuery] = useState("phone");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    const run = async () => { setLoading(true); try { const r = await fetch(`https://dummyjson.com/products/search?q=${encodeURIComponent(query)}`, { signal: controller.signal }); const d = await r.json(); setProducts(d.products || []); } catch (e) { if (e.name !== "AbortError") console.error(e); } finally { if (!controller.signal.aborted) setLoading(false); } };
    run(); return () => controller.abort();
  }, [query]);
  return <section><h2>useEffect 05 - Search API with Cleanup</h2><input value={query} onChange={e => setQuery(e.target.value)} /><p>{loading ? "Loading..." : `${products.length} results`}</p><ul>{products.slice(0, 6).map(p => <li key={p.id}>{p.title}</li>)}</ul></section>;
}
