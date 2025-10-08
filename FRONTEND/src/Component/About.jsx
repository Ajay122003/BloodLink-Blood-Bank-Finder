import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import Navbar from "./Navbar";

 function About() {
  return (
    <div>
    <Navbar/>
      <div id="content-wrapper">
      {/* HERO SECTION */}
      <header className="hero text-white py-5" style={{background: "linear-gradient(180deg, rgba(193,18,31,0.92), rgba(241,97,97,0.9))"}}>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-7">
              <h1 className="display-5 mt-3 fw-bold">Lifesaver Blood Network</h1>
              <p className="lead">
                A single platform connecting <strong>Donors</strong>, <strong>Doctors</strong>, and <strong>Hospitals</strong> to deliver life-saving blood faster.
              </p>
              <p className="mb-4">
                Our aim is to provide a service that connects suitable donors in time during emergencies when blood is needed, thereby saving lives.
              </p>
              <div className="d-flex gap-2 flex-wrap">
                <a href="#register" className="btn btn-light btn-lg">Register</a>
                <a href="#contact" className="btn btn-outline-light btn-lg">Contact Us</a>
              </div>
              <div className="mt-4">
                <small className="text-white-50">
                  Key features: Register / Login • Role-based Dashboards • Live Blood Inventory • Emergency Requests
                </small>
              </div>
            </div>
            <div className="col-lg-5 text-center mt-4 mt-lg-0">
              <div className="card p-3 role-card border-0 shadow-lg rounded-4">
                <div className="card-body">
                  <div className="row text-center">
                    <div className="col-4">
                      <i className="bi bi-person-heart fs-3"></i>
                      <h6 className="mt-2 mb-0">Donor</h6>
                      <small className="text-muted">Register • Share availability</small>
                    </div>
                    <div className="col-4">
                      <i className="bi bi-stethoscope fs-3"></i>
                      <h6 className="mt-2 mb-0">Doctor</h6>
                      <small className="text-muted">Request units • Manage patients</small>
                    </div>
                    <div className="col-4">
                      <i className="bi bi-hospital fs-3"></i>
                      <h6 className="mt-2 mb-0">Hospital</h6>
                      <small className="text-muted">Verify stocks • Respond fast</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ABOUT FEATURES */}
      <section className="py-5">
        <div className="container">
          <div className="row g-4 align-items-center">
            <div className="col-lg-6">
              <h2 className="fw-bold">What we offer</h2>
              <p className="text-muted">
                A seamless, role-aware system built with security and speed in mind. Each user —
                <strong> Donor</strong>, <strong> Doctor</strong>, <strong> Hospital</strong> — has tailored dashboards to fit their needs.
              </p>
              <ul className="list-unstyled mt-4">
                <li className="mb-3"><i className="bi bi-check-circle-fill text-success me-2"></i>Quick Registration & Secure Login</li>
                <li className="mb-3"><i className="bi bi-check-circle-fill text-success me-2"></i>Role-based Dashboards for Each User</li>
                <li className="mb-3"><i className="bi bi-check-circle-fill text-success me-2"></i>Live Blood Lists with Smart Filters</li>
                <li className="mb-3"><i className="bi bi-check-circle-fill text-success me-2"></i>Emergency Alerts and Fast Response</li>
              </ul>
            </div>
            <div className="col-lg-6 ">
              <div className="row g-3">
                {[{
                  icon: "bi-person-plus",
                  title: "Register / Login",
                  desc: "Create your account and select your role: Donor, Doctor, or Hospital."
                }, {
                  icon: "bi-list-check",
                  title: "Blood Inventory",
                  desc: "View available blood units by group & location."
                }, {
                  icon: "bi-bell",
                  title: "Emergency Requests",
                  desc: "Doctors raise urgent requests that notify nearby donors."
                }, {
                  icon: "bi-shield-lock",
                  title: "Secure System",
                  desc: "Verified users and protected data transactions."
                }].map((item, index) => (
                  <div key={index} className="col-6">
                    <div className="card  p-3 h-100 border-1 shadow-sm rounded-4 text-center">
                      <i className={`bi ${item.icon} fs-1 text-danger`}></i>
                      <h6 className="mt-3 fw-semibold">{item.title}</h6>
                      <p className="small text-muted">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-light py-5">
        <div className="container">
          <div className="text-center mb-4">
            <h3 className="fw-bold">How it works — Role-wise</h3>
            <p className="text-muted">ஒரு வல்லமை வாய்ந்த, பேபட்ச்-பிரிக்கப்பட்ட செயல்முறை</p>
          </div>
          <div className="row g-4">
            {[{
              role: "Donor",
              title: "Sign up • Share availability",
              desc: "Donors add blood group, last donation date, and get matched for emergencies.",
              points: ["Update availability quickly", "Receive verified requests", "Track donation history"]
            }, {
              role: "Doctor",
              title: "Request units • Manage cases",
              desc: "Doctors raise requests with patient details and monitor response.",
              points: ["Attach patient details", "Track request status", "Receive donor/hospital response"]
            }, {
              role: "Hospital",
              title: "Verify & dispatch units",
              desc: "Hospitals maintain inventory and confirm dispatch of blood units.",
              points: ["Update stock real-time", "Verify donor eligibility", "Close requests after dispatch"]
            }].map((item, i) => (
              <div key={i} className="col-md-4">
                <div className="card p-3 h-100 border-0 shadow-sm rounded-4">
                  <div className="card-body">
                    <span className="badge bg-danger mb-2">{item.role}</span>
                    <h5>{item.title}</h5>
                    <p className="small text-muted">{item.desc}</p>
                    <ul className="small text-muted ps-3">
                      {item.points.map((p, j) => <li key={j}>{p}</li>)}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-5">
        <div className="container text-center">
          <h3 className="fw-bold">Ready to save lives?</h3>
          <p className="text-muted">Join the network that connects hearts and saves lives through blood donation.</p>
          <a href="/register/donor" className="btn btn-danger btn-lg me-2">Register as Donor</a>
          <a href="/register/doctor" className="btn btn-outline-danger btn-lg me-2">Register as Doctor</a>
           <a href="/register/hospital" className="btn btn-outline-danger btn-lg ">Register as Hospital </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-dark text-light py-4">
        <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center">
          <p className="mb-0">© 2025 Lifesaver Blood Network</p>
          <small className="text-secondary">Made with ❤ to connect Donors, Doctors & Hospitals</small>
        </div>
      </footer>
      </div>
    </div>
  );
}

export default About