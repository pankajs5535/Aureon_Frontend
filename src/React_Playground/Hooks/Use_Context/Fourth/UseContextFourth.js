import { createContext, useContext, useState } from "react";
const CartContext = createContext();
function CartSummary() { const { count, add } = useContext(CartContext); return <p>Cart items: {count} <button onClick={add}>Add item</button></p>; }
export default function UseContextFourth() { const [count, setCount] = useState(0); return <section><h2>useContext 04 - Shared Cart State</h2><CartContext.Provider value={{ count, add: () => setCount(c => c + 1) }}><CartSummary /></CartContext.Provider></section>; }
