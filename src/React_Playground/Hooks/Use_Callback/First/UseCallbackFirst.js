import { useCallback, useState } from "react";
function ActionButton({ onAction }) { return <button onClick={onAction}>Increase from child</button>; }
export default function UseCallbackFirst() { const [count, setCount] = useState(0); const increase = useCallback(() => setCount(c => c + 1), []); return <section><h2>useCallback 01 - Memoize a Function</h2><p>{count}</p><ActionButton onAction={increase} /></section>; }
