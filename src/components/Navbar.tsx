import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className="brand" aria-label="Airbnb home">
        <span className="brand-dot" aria-hidden="true" />
        Airbnb
      </NavLink>

      <div className="nav-links">
        <NavLink to="/">Home</NavLink>

        <NavLink to="/listings">Listings</NavLink>

        <NavLink to="/services">Services</NavLink>
      </div>
    </nav>
  );
}
