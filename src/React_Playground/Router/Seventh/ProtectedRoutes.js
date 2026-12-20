import { useState } from "react";
import { Navigate, Route, Routes, Link } from "react-router-dom";

function ProtectedPage({ isLoggedIn }) {
  return isLoggedIn
    ? <p>This page is protected. You are signed in.</p>
    : <Navigate to="/login" replace />;
}

function LoginPage({ onLogin }) {
  return <div><p>Please sign in to view the protected page.</p><button onClick={onLogin}>Demo login</button></div>;
}

export default function ProtectedRoutes() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  return (
    <section>
      <h2>Router 07 - Protected Routes</h2>
      <p>Authentication: {isLoggedIn ? "Logged in" : "Logged out"}</p>
      <button onClick={() => setIsLoggedIn(false)}>Logout</button>
      <nav><Link to="/login">Login</Link> | <Link to="/private">Private page</Link></nav>
      <Routes>
        <Route path="/login" element={<LoginPage onLogin={() => setIsLoggedIn(true)} />} />
        <Route path="/private" element={<ProtectedPage isLoggedIn={isLoggedIn} />} />
        <Route path="/" element={<p>Open the private page to test route protection.</p>} />
      </Routes>
    </section>
  );
}
