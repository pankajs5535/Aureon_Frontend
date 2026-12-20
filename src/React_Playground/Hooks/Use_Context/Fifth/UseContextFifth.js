import { createContext, useContext, useState } from "react";
const AuthContext = createContext();
function Account() { const { user, login, logout } = useContext(AuthContext); return user ? <p>Signed in as {user} <button onClick={logout}>Logout</button></p> : <button onClick={() => login("Demo User")}>Login demo user</button>; }
export default function UseContextFifth() { const [user, setUser] = useState(null); return <section><h2>useContext 05 - Authentication State</h2><AuthContext.Provider value={{ user, login: setUser, logout: () => setUser(null) }}><Account /></AuthContext.Provider></section>; }
