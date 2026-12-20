import { useState } from "react";

export default function UseStateSeventh() {
  const [status, setStatus] = useState("Pending");
  const next = { Pending: "Processing", Processing: "Dispatched", Dispatched: "Delivered", Delivered: "Pending" };
  return <section><h2>useState 07 - Workflow Status</h2>
    <p>Order status: <strong>{status}</strong></p>
    <button onClick={() => setStatus(next[status])}>Move to next status</button>
  </section>;
}
