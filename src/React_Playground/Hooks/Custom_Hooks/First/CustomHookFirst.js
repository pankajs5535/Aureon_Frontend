import { useState } from "react";
function useCounter(initialValue = 0) { const [count, setCount] = useState(initialValue); return { count, increment: () => setCount(c => c + 1), decrement: () => setCount(c => c - 1), reset: () => setCount(initialValue) }; }
export default function CustomHookFirst() { const counter = useCounter(10); return <section><h2>Custom Hook 01 - useCounter</h2><p>{counter.count}</p><button onClick={counter.increment}>+</button><button onClick={counter.decrement}>-</button><button onClick={counter.reset}>Reset</button></section>; }
