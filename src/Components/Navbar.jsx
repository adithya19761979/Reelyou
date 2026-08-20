import React from "react";
import { NavLink, Link } from "react-router-dom";
import logo from "../assets/Logo/ReelYou.png";

function Navbar() {
  return (
    <nav className="navbar">

      {/* LOGO */}
      <div className="navbar-logo">
        <Link to="/">
          <img src={logo} alt="ReelYou" />
        </Link>
      </div>


      {/* NAVIGATION */}
      <div className="navbar-links">

        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "active" : ""
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/about"
          className={({ isActive }) =>
            isActive ? "active" : ""
          }
        >
          About
        </NavLink>

        <NavLink
          to="/services"
          className={({ isActive }) =>
            isActive ? "active" : ""
          }
        >
          Services
        </NavLink>

        <NavLink
          to="/portfolio"
          className={({ isActive }) =>
            isActive ? "active" : ""
          }
        >
          Portfolio
        </NavLink>

        <NavLink
          to="/contact"
          className={({ isActive }) =>
            isActive ? "active" : ""
          }
        >
          Contact
        </NavLink>

      </div>

    </nav>
  );
}

export default Navbar;