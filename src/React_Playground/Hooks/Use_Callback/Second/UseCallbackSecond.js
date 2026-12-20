import { memo, useCallback, useState } from "react";
const Child = memo(function Child({ onReset }) { return <button onClick={onReset}>Reset counter</button>; });
export default function UseCallbackSecond() { const [count, setCount] = useState(0); const reset = useCallback(() => setCount(0), []); return <section><h2>useCallback 02 - Stable Child Callback</h2><p>{count}</p><button onClick={() => setCount(c => c + 1)}>Increment</button><Child onReset={reset} /></section>; }
