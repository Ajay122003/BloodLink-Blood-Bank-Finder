import React, { useState } from "react";
import axios from "axios";
import {DoctorSidebar ,DonorSidebar, HospitalSidebar} from "./DashSidebar";


function Search() {
  const [bloodGroup, setBloodGroup] = useState("");
  const [location, setLocation] = useState("");
  const [donors, setDonors] = useState([]);
  const [hospitals, setHospitals] = useState([]);
  
  const role = localStorage.getItem("user_type")?.toLowerCase();

  const handleSearch = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/search-list/", {
        params: { blood_group: bloodGroup, location: location },
      });

      // backend la "donors" + "hospitals" nu send panna use pannalaam
      setDonors(res.data.donors || []);
      setHospitals(res.data.hospitals || []);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
   {role === "donor" && <DonorSidebar />}
    {role === "doctor" && <DoctorSidebar />}
    {role === "hospital" && <HospitalSidebar />}
    
   
<div id="content-wrapper" className=" min-vh-100 pt-4">
  <div className="container my-5">
    <h2 className="mb-4 text-center fw-bold text-primary">
       Search Blood Donors & Hospitals
    </h2>

 
    <div className="row g-3 mb-5">
      <div className="col-12 col-md-4">
        <input
          type="text"
          className="form-control form-control-lg shadow-sm rounded-3"
          placeholder="Blood Group (e.g., O+)"
          value={bloodGroup}
          onChange={(e) => setBloodGroup(e.target.value)}
        />
      </div>
      <div className="col-12 col-md-4">
        <input
          type="text"
          className="form-control form-control-lg shadow-sm rounded-3"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
      </div>
      <div className="col-12 col-md-4">
        <button
          className="btn btn-primary btn-lg w-100 fw-bold shadow"
          onClick={handleSearch}
        >
          Search
        </button>
      </div>
    </div>

   
    <h3 className="mb-4 text-danger fw-bold"> Donors</h3>
    <div className="row">
      {donors.length === 0 ? (
        <p className="text-muted">No donors found</p>
      ) : (
        donors.map((donor, index) => (
          <div className="col-6 col-md-3 mb-4" key={`donor-${index}`}>
            <div className="card shadow-lg border-0 rounded-4 h-100">
              <div className="card-body">
                <h5 className="card-title fw-bold text-dark">
                  {donor.name}
                </h5>
                <p className="card-text">
                  <span className="badge bg-danger me-2">
                    {donor.blood_group}
                  </span>
                  <span className="badge bg-secondary">{donor.location}</span>
                  <br />
                  <strong>Email:</strong> {donor.email} <br />
                  <strong>Phone:</strong> {donor.phone}
                </p>
                <button className="btn btn-outline-danger w-100 rounded-3 fw-bold">
                   Contact Donor
                </button>
              </div>
            </div>
          </div>
        ))
      )}
    </div>


    <h3 className="mb-4 mt-5 text-success fw-bold"> Hospitals</h3>
    <div className="row">
      {hospitals.length === 0 ? (
        <p className="text-muted">No hospitals found</p>
      ) : (
        hospitals.map((hospital, index) => (
          <div className="col-6 col-md-3 mb-4" key={`hospital-${index}`}>
            <div className="card shadow-lg border-success rounded-4 h-100">
              <div className="card-body">
                <h5 className="card-title fw-bold text-success">
                  {hospital.state}
                </h5>
                <p className="card-text">
                  <span className="badge bg-secondary">{hospital.location}</span>
                  <br />
                  <strong>Phone:</strong> {hospital.phone}
                </p>
                <button className="btn btn-success w-100 rounded-3 fw-bold">
                   Contact Hospital
                </button>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  </div>
</div>

    </>
  );
}

export default Search;


