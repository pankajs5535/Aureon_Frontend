import { createContext, useContext } from "react";
const ConfigContext = createContext();
function ApiInfo() { const config = useContext(ConfigContext); return <p>API base URL: {config.baseUrl}<br/>Environment: {config.environment}</p>; }
export default function UseContextSixth() { return <section><h2>useContext 06 - App Configuration</h2><ConfigContext.Provider value={{ baseUrl: "https://dummyjson.com", environment: "Learning / Demo" }}><ApiInfo /></ConfigContext.Provider></section>; }
