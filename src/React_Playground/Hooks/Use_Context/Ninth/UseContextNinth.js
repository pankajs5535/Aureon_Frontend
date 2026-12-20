import { createContext, useContext, useState } from "react";
const NoticeContext = createContext();
function NoticeButton() { const { notify } = useContext(NoticeContext); return <button onClick={() => notify("Inventory saved successfully.")}>Save inventory</button>; }
export default function UseContextNinth() { const [message, setMessage] = useState("No notifications"); return <section><h2>useContext 09 - Global Notification Function</h2><NoticeContext.Provider value={{ notify: setMessage }}><NoticeButton /></NoticeContext.Provider><p aria-live="polite">{message}</p></section>; }
