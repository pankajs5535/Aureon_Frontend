import { useState } from "react";

export default function UseStateSixth() {
  const [quantity, setQuantity] = useState(5);
  return <section><h2>useState 06 - Functional Updates</h2>
    <p>Cart quantity: {quantity}</p>
    <button onClick={() => setQuantity(q => q + 1)}>Add one</button>
    <button onClick={() => setQuantity(q => Math.max(0, q - 1))}>Remove one</button>
    <button onClick={() => setQuantity(5)}>Reset</button>
  </section>;
}
