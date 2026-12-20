import { createContext, useContext } from "react";
const EmployeeContext = createContext(null);
function EmployeeCard() { const employee = useContext(EmployeeContext); return <p>{employee.name} | {employee.department} | {employee.location}</p>; }
function EmployeePanel() { return <div><h3>Nested employee panel</h3><EmployeeCard /></div>; }
export default function UseContextSecond() { const employee = { name: "Mira", department: "Warehouse", location: "Nashik" }; return <section><h2>useContext 02 - Share Employee Data</h2><EmployeeContext.Provider value={employee}><EmployeePanel /></EmployeeContext.Provider></section>; }
