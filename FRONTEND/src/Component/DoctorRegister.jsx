import React, { useState } from "react";
import Navbar from "./Navbar";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";


function DoctorRegister() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    hospital: "",
    specialization: "",
    phone: "",
    email: "",
    city: "",
    license: "",   // ✅ must match Django model field
    password: "",
    photo: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setFormData({ ...formData, [name]: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = new FormData();
      for (let key in formData) {
        if (key === "photo") {
          if (formData.photo) data.append("photo", formData.photo);
        } else {
          data.append(key, formData[key] ?? "");
        }
      }

      const res = await axios.post("http://127.0.0.1:8000/api/doctor/", data);

      console.log("Server response:", res.status, res.data);
      alert("Register successfully!");
      navigate("/login");
    } catch (error) {
      if (error.response) {
        console.error("Server error:", error.response.status, error.response.data);
        alert("Server error: " + JSON.stringify(error.response.data));
      } else if (error.request) {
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
        <div className="py-4">
          <div className="row justify-content-center">
            <div className="col-lg-10 col-md-12">
              <div className="mt-4 p-4">
                <h3 className="text-center mb-4"><i className="bi bi-person-plus me-2"></i>Doctor Registration</h3>

                <form onSubmit={handleSubmit}>
                  <div className="row">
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

                    <div className="col-md-4 mb-3">
                      <label className="form-label">Name</label>
                      <input type="text" name="name" className="form-control" onChange={handleChange} />
                    </div>

                    <div className="col-md-4 mb-3">
                      <label className="form-label">Age</label>
                      <input type="number" name="age" className="form-control" onChange={handleChange} />
                    </div>

                    <div className="col-md-4 mb-3">
                      <label className="form-label">Gender</label>
                      <select name="gender" className="form-select" onChange={handleChange}>
                        <option value="">Select</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label">Hospital</label>
                      <input type="text" name="hospital" className="form-control" onChange={handleChange} />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label">Specialization</label>
                      <select name="specialization" className="form-select" onChange={handleChange}>
                        <option value="">Choose Specialization</option>
                        <option value="General Physician">General Physician</option>
                        <option value="Cardiologist">Cardiologist</option>
                        <option value="Orthopedic">Orthopedic</option>
                        <option value="Neurologist">Neurologist</option>
                        <option value="Dermatologist">Dermatologist</option>
                        <option value="Dentist">Dentist</option>
                        <option value="Pediatrician">Pediatrician</option>
                        <option value="Psychiatrist">Psychiatrist</option>
                      </select>
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label">Phone</label>
                      <input type="text" name="phone" className="form-control" onChange={handleChange} />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label">Email</label>
                      <input type="email" name="email" className="form-control" onChange={handleChange} />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label">City</label>
                      <input type="text" name="city" className="form-control" onChange={handleChange} />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label">License Number</label>
                      <input type="text" name="license" className="form-control" onChange={handleChange} />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label">Password</label>
                      <input type="password" name="password" className="form-control" onChange={handleChange} />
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
          </div>
        </div>
      </div>
    </>
  );
}

export default DoctorRegister;
