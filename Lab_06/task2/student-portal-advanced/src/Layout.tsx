import { Link, Outlet } from "react-router-dom";
import "./Layout.css";

function Layout() {
  return (
    <>
      <nav className="navbar">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/courses" className="nav-link">Courses</Link>
        <Link to="/about" className="nav-link">About</Link>
      </nav>
      <main className="main-content">
        <Outlet />
      </main>
      <footer className="footer">Student Portal 2026</footer>
    </>
  );
}

export default Layout;
