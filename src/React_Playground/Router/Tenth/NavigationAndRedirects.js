import { useState } from "react";
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";

function StartPage() {
  const navigate = useNavigate();
  return <div><p>Start page</p><button onClick={() => navigate("/destination")}>Navigate to destination</button></div>;
}

function DestinationPage() {
  const navigate = useNavigate();
  return <div><p>You reached the destination page.</p><button onClick={() => navigate(-1)}>Go back</button></div>;
}

export default function NavigationAndRedirects() {
  const [redirect, setRedirect] = useState(false);
  if (redirect) return <Navigate to="/destination" replace />;
  return (
    <section>
      <h2>Router 10 - Navigation and Redirects</h2>
      <button onClick={() => setRedirect(true)}>Redirect to destination</button>
      <Routes>
        <Route path="/" element={<StartPage />} />
        <Route path="/destination" element={<DestinationPage />} />
      </Routes>
    </section>
  );
}
