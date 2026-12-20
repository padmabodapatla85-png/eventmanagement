import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { FaCalendarAlt, FaBars, FaTimes, FaUserCircle } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";
import "./Navbar.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const close = () => setOpen(false);
  const handleLogout = () => { logout(); close(); navigate("/"); };

  return (
    <header className="navbar">
      <div className="nav-inner container">
        <Link className="brand" to="/" onClick={close}><span className="brand-icon"><FaCalendarAlt /></span><span>EVENTIFY</span></Link>
        <button className="menu-button" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <FaTimes /> : <FaBars />}</button>
        <nav className={open ? "nav-links open" : "nav-links"}>
          <NavLink to="/" onClick={close}>Home</NavLink>
          <NavLink to="/about" onClick={close}>About</NavLink>
          <NavLink to="/events" onClick={close}>Events</NavLink>
          <NavLink to="/services" onClick={close}>Services</NavLink>
          <NavLink to="/contact" onClick={close}>Contact</NavLink>
          {user ? (
            <>
              <NavLink to="/my-bookings" onClick={close}>My Bookings</NavLink>
              {user.role === "admin" && <NavLink to="/admin" onClick={close}>Admin</NavLink>}
              <button className="nav-user" onClick={handleLogout}><FaUserCircle /> Logout</button>
            </>
          ) : (
            <><Link className="nav-login" to="/login" onClick={close}>Login</Link><Link className="nav-register" to="/register" onClick={close}>Register</Link></>
          )}
        </nav>
      </div>
    </header>
  );
}
