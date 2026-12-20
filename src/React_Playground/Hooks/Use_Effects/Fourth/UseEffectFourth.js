import { useEffect, useState } from "react";

export default function UseEffectFourth() {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => { const id = setInterval(() => setSeconds(s => s + 1), 1000); return () => clearInterval(id); }, []);
  return <section><h2>useEffect 04 - Timer and Cleanup</h2><p>Elapsed: {seconds}s</p></section>;
}
