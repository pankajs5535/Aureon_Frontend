import { useRef } from "react";
export default function UseRefFirst() { const inputRef = useRef(null); return <section><h2>useRef 01 - Focus an Input</h2><input ref={inputRef} placeholder="Employee name" /><button onClick={() => inputRef.current.focus()}>Focus input</button></section>; }
