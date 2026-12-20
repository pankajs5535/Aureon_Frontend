import { useEffect, useState } from "react";

export default function UseEffectSixth() {
  const [userId, setUserId] = useState(1); const [user, setUser] = useState(null); const [error, setError] = useState("");
  useEffect(() => { let active = true; setUser(null); setError(""); fetch(`https://jsonplaceholder.typicode.com/users/${userId}`).then(r => { if (!r.ok) throw new Error("Unable to load user"); return r.json(); }).then(data => { if (active) setUser(data); }).catch(e => { if (active) setError(e.message); }); return () => { active = false; }; }, [userId]);
  return <section><h2>useEffect 06 - Fetch by Selected ID</h2><button onClick={() => setUserId(id => id === 10 ? 1 : id + 1)}>Next user</button><p>User ID: {userId}</p>{user && <p>{user.name} - {user.email}</p>}{error && <p role="alert">{error}</p>}</section>;
}
