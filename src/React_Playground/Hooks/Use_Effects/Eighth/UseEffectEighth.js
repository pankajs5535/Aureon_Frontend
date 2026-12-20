import { useEffect, useState } from "react";

export default function UseEffectEighth() {
  const [page, setPage] = useState(1); const [items, setItems] = useState([]);
  useEffect(() => { let cancelled = false; fetch(`https://dummyjson.com/posts?limit=5&skip=${(page - 1) * 5}`).then(r => r.json()).then(d => { if (!cancelled) setItems(d.posts || []); }); return () => { cancelled = true; }; }, [page]);
  return <section><h2>useEffect 08 - API Pagination</h2><button disabled={page === 1} onClick={() => setPage(p => p - 1)}>Previous</button> Page {page} <button onClick={() => setPage(p => p + 1)}>Next</button><ul>{items.map(x => <li key={x.id}>{x.title}</li>)}</ul></section>;
}
