import React, { useState } from 'react'
import Navbar from './Navbar'
import { useNavigate } from 'react-router-dom';

function HospitalRegister() {
  const [Hospitaldata, setHospitaldata] = useState({
    name: '',
    address: '', 
    city: '', 
    state: '', 
    phone: '', 
    blood: '',
    email: '',
    password: ''
  });

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await fetch("http://127.0.0.1:8000/api/hospital/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(Hospitaldata),
    });

    const data = await response.json();
    if (response.ok) {
      alert("Hospital registered successfully!");
      navigate("/login"); // redirect after success
    } else {
      alert("Error: " + JSON.stringify(data));
    }
  };

  return (
    <>
      <Navbar/>
     <div id="content-wrapper">
  <div className="py-4">
    <div className="row justify-content-center">
      <div className="col-lg-10 col-md-12">
        <div className="mt-4 p-4">
          <h3 className="text-center mb-4">Hospital Registration</h3>

          <form onSubmit={handleSubmit}>
            <div className="row">
              {/* Hospital Name */}
              <div className="col-md-12 mb-3">
                <label className="form-label">Hospital Name</label>
                <input
                  type="text"
                  className="form-control"
                  name="name"
                  value={Hospitaldata.name}
                  onChange={(e) =>
                    setHospitaldata({ ...Hospitaldata, name: e.target.value })
                  }
                />
              </div>

              {/* Address */}
              <div className="col-md-12 mb-3">
                <label className="form-label">Address</label>
                <input
                  type="text"
                  className="form-control"
                  name="address"
                  value={Hospitaldata.address}
                  onChange={(e) =>
                    setHospitaldata({ ...Hospitaldata, address: e.target.value })
                  }
                />
              </div>

              {/* City */}
              <div className="col-md-6 mb-3">
                <label className="form-label">City</label>
                <input
                  type="text"
                  className="form-control"
                  name="city"
                  value={Hospitaldata.city}
                  onChange={(e) =>
                    setHospitaldata({ ...Hospitaldata, city: e.target.value })
                  }
                />
              </div>

              {/* State */}
              <div className="col-md-6 mb-3">
                <label className="form-label">State</label>
                <input
                  type="text"
                  className="form-control"
                  name="state"
                  value={Hospitaldata.state}
                  onChange={(e) =>
                    setHospitaldata({ ...Hospitaldata, state: e.target.value })
                  }
                />
              </div>

              {/* Phone */}
              <div className="col-md-6 mb-3">
                <label className="form-label">Phone</label>
                <input
                  type="text"
                  className="form-control"
                  name="phone"
                  value={Hospitaldata.phone}
                  onChange={(e) =>
                    setHospitaldata({ ...Hospitaldata, phone: e.target.value })
                  }
                />
              </div>

              {/* Blood Available */}
              <div className="col-md-12 mb-3">
                <label className="form-label">Blood Available (in units)</label>
                <div className="row">
                  {["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"].map(
                    (group) => (
                      <div className="col-md-3 mb-2" key={group}>
                        <label className="form-label">{group}</label>
                        <input
                          type="number"
                          className="form-control"
                          min="0"
                          value={Hospitaldata.blood[group] || ""}
                          onChange={(e) =>
                            setHospitaldata({
                              ...Hospitaldata,
                              blood: {
                                ...Hospitaldata.blood,
                                [group]: e.target.value,
                              },
                            })
                          }
                        />
                      </div>
                    )
                  )}
                </div>
              </div>

              {/* Email */}
              <div className="col-md-6 mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  name="email"
                  value={Hospitaldata.email}
                  onChange={(e) =>
                    setHospitaldata({ ...Hospitaldata, email: e.target.value })
                  }
                />
              </div>

              {/* Password */}
              <div className="col-md-6 mb-3">
                <label className="form-label">Password</label>
                <input
                  type="password"
                  className="form-control"
                  name="password"
                  value={Hospitaldata.password}
                  onChange={(e) =>
                    setHospitaldata({ ...Hospitaldata, password: e.target.value })
                  }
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
    </div>
  </div>
</div>

    </>
  )
}

export default HospitalRegister
