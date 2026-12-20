import { useState } from "react";

export default function UseStateThird() {
  const [employee, setEmployee] = useState({ name: "Aarav", role: "Developer", salary: 45000 });
  return <section><h2>useState 03 - Update Object State</h2>
    <p>{employee.name} | {employee.role} | ₹{employee.salary}</p>
    <button onClick={() => setEmployee(current => ({ ...current, role: "Senior Developer" }))}>Promote</button>
    <button onClick={() => setEmployee(current => ({ ...current, salary: current.salary + 5000 }))}>Increase salary</button>
  </section>;
}
