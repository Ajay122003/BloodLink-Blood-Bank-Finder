import React, { useState } from "react";
import Navbar from "./Navbar";

function ForgotPassword() {
  const [formData, setFormData] = useState({
    user_type: "",
    email: "",
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://127.0.0.1:8000/api/forgot-password/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage(data.message);
      } else {
        setMessage(data.error || "Something went wrong");
      }
    } catch (error) {
      setMessage("Error: " + error.message);
    }
  };

  return (
    <>
      <Navbar />
      <div id="content-wrapper">
      <div className="container mt-5">
        <h3 className="text-center mb-4 pt-5">Forgot Password</h3>
        <form onSubmit={handleSubmit} className="col-md-6 mx-auto">
          <div className="mb-3">
            <label className="form-label">User Type</label>
            <select
              className="form-select"
              name="user_type"
              value={formData.user_type}
              onChange={handleChange}
              required
            >
              <option value="">Choose User</option>
              <option value="Donor">Donor</option>
              <option value="Doctor">Doctor</option>
              <option value="Hospital">Hospital</option>
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label">Registered Email</label>
            <input
              type="email"
              name="email"
              className="form-control"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="btn btn-danger w-100">
            Reset Password
          </button>
        </form>

        {message && <p className="text-center mt-3">{message}</p>}
      </div>
      </div>
    </>
  );
}

export default ForgotPassword;
