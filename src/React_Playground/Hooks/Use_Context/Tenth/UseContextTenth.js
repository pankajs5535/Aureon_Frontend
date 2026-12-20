import { createContext, useContext, useMemo, useState } from "react";
const DashboardContext = createContext();
function DashboardTiles() { const { summary } = useContext(DashboardContext); return <p>Employees: {summary.employees} | Open orders: {summary.orders} | Stock units: {summary.stock}</p>; }
export default function UseContextTenth() { const [refresh, setRefresh] = useState(0); const summary = useMemo(() => ({ employees: 120 + refresh, orders: 18 - Math.min(refresh, 10), stock: 840 + refresh * 5 }), [refresh]); return <section><h2>useContext 10 - Dashboard Summary</h2><button onClick={() => setRefresh(n => n + 1)}>Refresh demo data</button><DashboardContext.Provider value={{ summary }}><DashboardTiles /></DashboardContext.Provider></section>; }
