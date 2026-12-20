import { useEffect, useState } from "react";

export default function UseEffectSeventh() {
  const [online, setOnline] = useState(navigator.onLine);
  useEffect(() => { const on = () => setOnline(true); const off = () => setOnline(false); window.addEventListener("online", on); window.addEventListener("offline", off); return () => { window.removeEventListener("online", on); window.removeEventListener("offline", off); }; }, []);
  return <section><h2>useEffect 07 - Browser Event Listener</h2><p>Network: {online ? "Online" : "Offline"}</p></section>;
}
