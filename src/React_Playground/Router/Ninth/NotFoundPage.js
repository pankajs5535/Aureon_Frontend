import { Link, Route, Routes } from "react-router-dom";

function NotFound() {
  return <div><h3>404 - Page Not Found</h3><p>The requested page does not exist.</p><Link to="/">Return to home</Link></div>;
}

export default function NotFoundPage() {
  return (
    <section>
      <h2>Router 09 - Not Found (404) Page</h2>
      <nav><Link to="/">Home</Link> | <Link to="/unknown-address">Unknown address</Link></nav>
      <Routes>
        <Route path="/" element={<p>Welcome to the demo home page.</p>} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </section>
  );
}
