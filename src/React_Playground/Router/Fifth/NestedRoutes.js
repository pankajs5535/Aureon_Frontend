import { Link, Outlet, Route, Routes } from "react-router-dom";

function DashboardLayout() {
  return (
    <div>
      <h3>Dashboard</h3>
      <nav>
        <Link to="overview">Overview</Link> |{" "}
        <Link to="reports">Reports</Link>
      </nav>
      <Outlet />
    </div>
  );
}

export default function NestedRoutes() {
  return (
    <section>
      <h2>Router 05 - Nested Routes</h2>
      <Routes>
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<p>Choose a dashboard section.</p>} />
          <Route path="overview" element={<p>Dashboard overview content.</p>} />
          <Route path="reports" element={<p>Dashboard reports content.</p>} />
        </Route>
      </Routes>
    </section>
  );
}
