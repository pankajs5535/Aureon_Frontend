import { useState } from "react";

export default function UseStateFourth() {
  const [products, setProducts] = useState(["Laptop", "Mouse"]);
  const [name, setName] = useState("");
  const add = () => { if (name.trim()) { setProducts(items => [...items, name.trim()]); setName(""); } };
  return <section><h2>useState 04 - Manage an Array</h2>
    <input value={name} onChange={e => setName(e.target.value)} placeholder="Product name" />
    <button onClick={add}>Add product</button>
    <ul>{products.map((product, index) => <li key={`${product}-${index}`}>{product} <button onClick={() => setProducts(items => items.filter((_, i) => i !== index))}>Remove</button></li>)}</ul>
  </section>;
}
