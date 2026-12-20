import { useState } from "react";

export default function UseStateNinth() {
  const [rows, setRows] = useState([{ id: 1, item: "Carton", qty: 12 }, { id: 2, item: "Box", qty: 8 }]);
  const update = id => setRows(items => items.map(row => row.id === id ? { ...row, qty: row.qty + 1 } : row));
  return <section><h2>useState 09 - Update Nested List Items</h2>
    {rows.map(row => <p key={row.id}>{row.item}: {row.qty} <button onClick={() => update(row.id)}>Receive one</button></p>)}
  </section>;
}
