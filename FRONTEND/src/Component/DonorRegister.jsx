import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "./Navbar";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";


function DonorRegister({ user }) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    phone: "",
    email: "",
    location: "",
    blood_group: "",
    password: "",
    photo: null,
  });

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "photo") {
      setFormData({ ...formData, photo: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  // Handle form submit
  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const data = new FormData();
    for (let key in formData) {
      // only append photo if selected
      if (key === "photo") {
        if (formData.photo) data.append("photo", formData.photo);
      } else {
        data.append(key, formData[key] ?? "");
      }
    }

    // let axios set Content-Type (multipart/form-data with boundary)
    const res = await axios.post("http://127.0.0.1:8000/api/donor/", data);

    console.log("Server response:", res.status, res.data);
    alert("Register successfully!");
    navigate("/login");
  } catch (error) {
    // show detailed error — this is important for debugging
    if (error.response) {
      // server responded with status code outside 2xx
      console.error("Server error:", error.response.status, error.response.data);
      alert("Server error: " + JSON.stringify(error.response.data));
    } else if (error.request) {
      // request made but no response
      console.error("No response from server:", error.request);
      alert("No response from server. Is backend running?");
    } else {
      console.error("Axios error:", error.message);
      alert("Error: " + error.message);
    }
  }
};

  return (
    <>
      <Navbar />
      <div id="content-wrapper">
        <div className="container p-5 mt-4">
          <h3 className="mb-4 text-center"><i className="bi bi-person-plus me-2"></i>Donor Registration</h3>
          <form onSubmit={handleSubmit}>
            <div className="row">
              {/* Photo Upload */}
              <div className="col-md-12 mb-3">
                <label className="form-label">Upload Photo</label>
                <input
                  type="file"
                  name="photo"
                  className="form-control"
                  accept="image/*"
                  onChange={handleChange}
                />
              </div>

              {/* Name */}
              <div className="col-md-4 mb-3">
                <label className="form-label">Name</label>
                <input
                  type="text"
                  name="name"
                  className="form-control"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Age */}
              <div className="col-md-4 mb-3">
                <label className="form-label">Age</label>
                <input
                  type="number"
                  name="age"
                  className="form-control"
                  value={formData.age}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Gender */}
              <div className="col-md-4 mb-3">
                <label className="form-label">Gender</label>
                <select
                  name="gender"
                  className="form-select"
                  value={formData.gender}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Phone */}
              <div className="col-md-6 mb-3">
                <label className="form-label">Phone</label>
                <input
                  type="text"
                  name="phone"
                  className="form-control"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Email */}
              <div className="col-md-6 mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* City */}
              <div className="col-md-6 mb-3">
                <label className="form-label">City</label>
                <input
                  type="text"
                  name="location"
                  className="form-control"
                  value={formData.location}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Blood Group */}
              <div className="col-md-6 mb-3">
                <label className="form-label">Blood Group</label>
                <select
                  name="blood_group"
                  className="form-select"
                  value={formData.blood_group}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select</option>
                  <option value="A+">A+</option>
                  <option value="A-">A-</option>
                  <option value="B+">B+</option>
                  <option value="B-">B-</option>
                  <option value="O+">O+</option>
                  <option value="O-">O-</option>
                  <option value="AB+">AB+</option>
                  <option value="AB-">AB-</option>
                </select>
              </div>

              {/* Password */}
              <div className="col-md-6 mb-3">
                <label className="form-label">Password</label>
                <input
                  type="password"
                  name="password"
                  className="form-control"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="text-center mt-3">
              <button type="submit" className="btn btn-danger px-5">
                Register
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

export default DonorRegister;

