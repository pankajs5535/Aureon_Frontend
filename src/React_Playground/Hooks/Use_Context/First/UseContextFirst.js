import { createContext, useContext, useState } from "react";
const ThemeContext = createContext();
function Toolbar() { const { theme, toggle } = useContext(ThemeContext); return <div style={{ padding: 16, background: theme === "dark" ? "#333" : "#eee", color: theme === "dark" ? "white" : "#222" }}><p>Current theme: {theme}</p><button onClick={toggle}>Toggle theme</button></div>; }
export default function UseContextFirst() { const [theme, setTheme] = useState("light"); return <section><h2>useContext 01 - Theme Context</h2><ThemeContext.Provider value={{ theme, toggle: () => setTheme(t => t === "light" ? "dark" : "light") }}><Toolbar /></ThemeContext.Provider></section>; }
