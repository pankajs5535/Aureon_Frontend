import { useEffect, useState } from "react";

export default function UseEffectThird() {
  const [count, setCount] = useState(0);
  useEffect(() => { document.title = `Count: ${count}`; }, [count]);
  return <section><h2>useEffect 03 - Dependency Array</h2><p>Count: {count}</p><button onClick={() => setCount(c => c + 1)}>Increase</button><p>Browser tab title follows the count.</p></section>;
}
