import { useEffect, useState } from "react";
function useDocumentTitle(title) { useEffect(() => { const old = document.title; document.title = title; return () => { document.title = old; }; }, [title]); }
export default function CustomHookThird() { const [count, setCount] = useState(0); useDocumentTitle(`Counter ${count}`); return <section><h2>Custom Hook 03 - useDocumentTitle</h2><p>{count}</p><button onClick={() => setCount(c => c + 1)}>Increase</button></section>; }
