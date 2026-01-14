import { Link, Outlet } from "react-router-dom";

function Layout() {
  return (
    <div>
      <h2>React Router Lab</h2>
      <nav>
        <Link to="/">Home</Link> |{" "}
        <Link to="/users">Users</Link>
      </nav>
      <hr />
      <Outlet />
    </div>
  );
}

export default Layout;
