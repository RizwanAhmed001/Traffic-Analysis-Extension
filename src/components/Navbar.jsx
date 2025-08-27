import { Link } from "react-router-dom"; 
import "./Navbar.css"; // ✅ Import custom styles for navbar

function Navbar() {
  return (
    <nav className="navbar">
      {/* ✅ Left side logo */}
      <h1 className="logo">Anslation</h1>

      {/* ✅ Navigation links using React Router */}
      <div className="nav-links">
        <Link to="/">Show visits</Link>   {/* Home page */}
        <Link to="/countries">Top Countries</Link> {/* Countries page */}
        <Link to="/referrers">Referrers</Link> {/* Referrers page */}
      </div>

      {/* ✅ Right-side small logo/initial (can be user profile or branding) */}
      <h1 className="log">A</h1>
    </nav>
  );
}

export default Navbar;
