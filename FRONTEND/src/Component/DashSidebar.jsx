import React, { useState } from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

// Donor Sidebar
export function DonorSidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const toggleSidebar = () => setIsOpen(!isOpen);

  return (
    <div>
      {/* Mobile Topbar */}
      <nav className="navbar navbar-dark bg-dark d-lg-none fixed-top">
        <div className="container-fluid d-flex justify-content-between">
          <button className="btn btn-outline-light" onClick={toggleSidebar}>
            <i className="bi bi-list"></i>
          </button>
          <span className="navbar-brand mb-0 h1">Donor Dashboard</span>
        </div>
      </nav>

      {/* Sidebar */}
      <div
        className={`sidebar d-flex flex-column p-3 ${isOpen ? "active" : ""}`}
        style={{
          minHeight: "100vh",
          backgroundColor: "#E62727",
          color: "white",
          transition: "all 0.3s ease-in-out",
          width: "250px",
          position: "fixed",
          top: 0,
          left: "-250px",
          zIndex: 1050,
        }}
      >
        <h5 className="text-white fw-bold mb-4">Donor</h5>
        <nav className="nav flex-column">
          <Link to="/donor/dashboard" className="nav-link text-white">
            <i className="bi bi-speedometer2 me-2"></i> Dashboard
          </Link>
          <Link to="/profile" className="nav-link text-white">
            <i className="bi bi-person-circle me-2"></i> Donor Profile
          </Link>
          <Link to="/search" className="nav-link text-white">
            <i className="bi bi-search me-2"></i> Search
          </Link>
          <Link to="/donor/donate" className="nav-link text-white">
            <i className="bi bi-heart-fill me-2"></i> Donate Blood
          </Link>
        </nav>
      </div>
    </div>
  );
}

// Doctor Sidebar
export function DoctorSidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const toggleSidebar = () => setIsOpen(!isOpen);

  return (
    <div>
      {/* Mobile Topbar */}
      <nav className="navbar navbar-dark bg-dark d-lg-none fixed-top">
        <div className="container-fluid d-flex justify-content-between">
          <button className="btn btn-outline-light" onClick={toggleSidebar}>
            <i className="bi bi-list"></i>
          </button>
          <span className="navbar-brand mb-0 h1">Doctor Dashboard</span>
        </div>
      </nav>

      {/* Sidebar */}
      <div
        className={`sidebar d-flex flex-column p-3 ${isOpen ? "active" : ""}`}
        style={{
          minHeight: "100vh",
          backgroundColor: "#1E93AB",
          color: "white",
          transition: "all 0.3s ease-in-out",
          width: "250px",
          position: "fixed",
          top: 0,
          left: "-250px",
          zIndex: 1050,
        }}
      >
        <h5 className="text-white fw-bold mb-4">Doctor</h5>
        <nav className="nav flex-column">
          <Link to="/doctor/dashboard" className="nav-link text-white">
            <i className="bi bi-speedometer2 me-2"></i> Dashboard
          </Link>
          <Link to="/doctor/profile" className="nav-link text-white">
            <i className="bi bi-person-badge me-2"></i> Doctor Profile
          </Link>
          <Link to="/search" className="nav-link text-white">
            <i className="bi bi-search me-2"></i> Search
          </Link>
          <Link to="/doctor/requests" className="nav-link text-white">
            <i className="bi bi-droplet-half me-2"></i> Blood Requests
          </Link>
          <Link to="/doctor/patients" className="nav-link text-white">
            <i className="bi bi-people-fill me-2"></i> Patients
          </Link>
        </nav>
      </div>
    </div>
  );
}


export function HospitalSidebar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => setIsOpen(!isOpen);

  return (
    <div>
      {/* Mobile Topbar */}
      <nav className="navbar navbar-dark bg-dark d-lg-none fixed-top">
        <div className="container-fluid d-flex justify-content-between">
          <button className="btn btn-outline-light" onClick={toggleSidebar}>
            <i className="bi bi-list"></i>
          </button>
          <span className="navbar-brand mb-0 h1">Hospital Dashboard</span>
        </div>
      </nav>

      {/* Sidebar */}
      <div
        className={`sidebar d-flex flex-column p-3 ${isOpen ? "active" : ""}`}
        style={{
          minHeight: "100vh",
          backgroundColor: "#E62727",
          color: "white",
          transition: "all 0.3s ease-in-out",
          width: "250px",
          position: "fixed",
          top: 0,
          left: "-250px",
          zIndex: 1050,
        }}
      >
        <h5 className="text-white fw-bold mb-4">Hospital</h5>
        <nav className="nav flex-column">
          <Link to="/hospital/dashboard" className="nav-link text-white">
            <i className="bi bi-speedometer2 me-2"></i> Dashboard
          </Link>
          <Link to="/hospital/profile" className="nav-link text-white">
            <i className="bi bi-hospital me-2"></i> Hospital Profile
          </Link>
          <Link to="/hospital/bloodstock" className="nav-link text-white">
            <i className="bi bi-archive-fill me-2"></i> Blood Stock
          </Link>
          <Link to="/search" className="nav-link text-white">
            <i className="bi bi-search me-2"></i> Search
          </Link>
          <Link to="/hospital/requests" className="nav-link text-white">
            <i className="bi bi-envelope-fill me-2"></i> Requests
          </Link>
        </nav>
      </div>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="overlay"
          onClick={toggleSidebar}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0,0,0,0.5)",
            zIndex: 1040,
          }}
        ></div>
      )}
    </div>
  );
}





