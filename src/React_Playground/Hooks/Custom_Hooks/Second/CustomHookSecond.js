import { useState } from "react";
function useToggle(initial = false) { const [value, setValue] = useState(initial); const toggle = () => setValue(v => !v); return [value, toggle]; }
export default function CustomHookSecond() { const [visible, toggle] = useToggle(); return <section><h2>Custom Hook 02 - useToggle</h2><button onClick={toggle}>{visible ? "Hide" : "Show"} details</button>{visible && <p>Warehouse details are visible.</p>}</section>; }
