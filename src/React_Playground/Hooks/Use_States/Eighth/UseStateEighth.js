import { useEffect, useState } from "react";

export default function UseStateEighth() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const load = async () => {
    setLoading(true); setError("");
    try { const response = await fetch("https://dummyjson.com/products?limit=5"); if (!response.ok) throw new Error("Request failed"); const data = await response.json(); setProducts(data.products); }
    catch (err) { setError(err.message); } finally { setLoading(false); }
  };
  return <section><h2>useState 08 - API Response and Loading</h2><button onClick={load}>Load products</button>
    {loading && <p>Loading...</p>}{error && <p role="alert">{error}</p>}
    <ul>{products.map(p => <li key={p.id}>{p.title} - ${p.price}</li>)}</ul>
  </section>;
}
