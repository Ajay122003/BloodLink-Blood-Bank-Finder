
import React from "react";
import { Link, useLocation } from "react-router-dom";
import "bootstrap-icons/font/bootstrap-icons.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import logo from "../assets/image/logo3.jpg";

function Navbar() {
  const location = useLocation(); // active link highlight

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark shadow fixed-top">
        <div className="container flex-lg-column">
          {/* Brand Logo / Name */}
          <Link className="navbar-brand mb-lg-4 mx-lg-auto" to="/">
            <span className="h3 fw-bold d-block d-lg-none text-danger">
              Blood Link
            </span>
            <img
              src={logo}
              alt="Logo"
              className="d-none d-lg-block rounded-circle "
              style={{ width: "160px", height: "160px" }}
            />
          </Link>

          {/* Toggle Button */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <i className="bi bi-list text-white fs-1"></i>
          </button>

          {/* Menu */}
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto flex-lg-column text-lg-start">
              <li className="nav-item">
                <Link
                  className="nav-link fw-bold nav-text" to="/"
                >
                  <i className="bi bi-house-door me-2"></i> Home
                </Link>
              </li>

              <li className="nav-item">
                <Link
                  className="nav-link fw-bold nav-text "
                 
                  to="/about"
                >
                  <i className="bi bi-info-circle me-2"></i> About
                </Link>
              </li>

              <li className="nav-item dropdown">
                <Link
                  className="nav-link dropdown-toggle fw-bold nav-text"
                  to="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  <i className="bi bi-person-plus me-2"></i> Register
                </Link>
                <ul className="dropdown-menu dropdown-menu-dark">
                  <li>
                    <Link className="dropdown-item" to="/register/doctor">
                      Doctor
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/register/hospital">
                      Hospital
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/donor">
                      Donor
                    </Link>
                  </li>
                </ul>
              </li>

              <li className="nav-item">
                <Link
                  className="nav-link fw-bold nav-text $"
                  
                  to="/login"
                >
                  <i className="bi bi-speedometer2 me-2"></i> Dashboard
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>


    </>
  );
}

export default Navbar;
