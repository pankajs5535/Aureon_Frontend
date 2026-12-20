import { useEffect, useState } from "react";
function useWindowWidth() { const [width, setWidth] = useState(window.innerWidth); useEffect(() => { const resize = () => setWidth(window.innerWidth); window.addEventListener("resize", resize); return () => window.removeEventListener("resize", resize); }, []); return width; }
export default function CustomHookFourth() { const width = useWindowWidth(); return <section><h2>Custom Hook 04 - useWindowWidth</h2><p>Window width: {width}px</p></section>; }
