import { useRef, useState } from "react";
export default function UseRefSecond() { const [value, setValue] = useState(""); const renders = useRef(0); renders.current += 1; return <section><h2>useRef 02 - Mutable Render Counter</h2><input value={value} onChange={e => setValue(e.target.value)} /><p>Input: {value || "empty"}</p><p>Render count (ref): {renders.current}</p></section>; }
