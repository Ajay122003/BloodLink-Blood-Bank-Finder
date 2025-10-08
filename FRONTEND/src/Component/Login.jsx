// import React, { useState } from "react";
// import Navbar from "./Navbar";
// import { useNavigate } from "react-router-dom";
// import { Link } from "react-router-dom"; 
// import "bootstrap/dist/css/bootstrap.min.css";
// import "bootstrap-icons/font/bootstrap-icons.css";


// function Login() {
//   const [formData, setFormData] = useState({
//     user_type: "",
//     email: "",
//     password: "",
//   });
//   const [loading, setLoading] = useState(false);

//   const navigate = useNavigate();

//   // Input change handler
//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   // Form submit handler
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       const response = await fetch("http://127.0.0.1:8000/api/login/", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(formData),
//       });

//       const data = await response.json();

//       if (response.ok) {
//          alert(data.message || "Login successful!");
//          localStorage.setItem("token", data.token || "");
//         localStorage.setItem("user_type", formData.user_type);
//         localStorage.setItem("user_id", data.user_id); // save role

//         // role-based redirect
//         if (formData.user_type === "Donor") navigate("/donordash");
//         else if (formData.user_type === "Doctor") navigate("/doctordash");
//         else if (formData.user_type === "Hospital") navigate("/hospitaldash");
// }

//        else {
//         alert(data.error || "Invalid credentials");
//       }
//     } catch (error) {
//       console.error("Login error:", error);
//       alert("Something went wrong. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <>
//       <Navbar />
//      <div id="content-wrapper">
//         <div className="py-4">
//           <div className="row justify-content-center">
//             <div className="col-lg-10 col-md-12">
//               <div className="mt-4 p-4">
//                 <h3 className="text-center mb-4"><i className="bi bi-person-circle me-2"></i>User Login</h3>

//                 <form onSubmit={handleSubmit}>
//                   <div className="row d-flex justify-content-center">
//                     {/* User Type */}
//                     <div className="col-md-8 mb-3">
//                       <label className="form-label">User Type</label>
//                       <select
//                         className="form-select"
//                         name="user_type"
//                         value={formData.user_type}
//                         onChange={handleChange}
//                         required
//                       >
//                         <option value="">Choose User</option>
//                         <option value="Donor">Donor</option>
//                         <option value="Doctor">Doctor</option>
//                         <option value="Hospital">Hospital</option>
//                       </select>
//                     </div>

//                     {/* Email */}
//                     <div className="col-md-8 mb-3">
//                       <label className="form-label">Email</label>
//                       <input
//                         type="email"
//                         name="email"
//                         className="form-control"
//                         placeholder="Enter email"
//                         value={formData.email}
//                         onChange={handleChange}
//                         required
//                       />
//                     </div>

//                     {/* Password */}
//                     <div className="col-md-8 mb-3">
//                       <label className="form-label">Password</label>
//                       <input
//                         type="password"
//                         name="password"
//                         className="form-control"
//                         placeholder="Enter your password"
//                         value={formData.password}
//                         onChange={handleChange}
//                         required
//                       />
//                     </div>

//                     {/* Submit button */}
//                     <div className="d-flex justify-content-around mt-3">
//                     <Link className="dropdown-item" to="/forget-password">
//                       forgetpassword?
//                     </Link>
//                       <button
//                         type="submit"
//                         className="btn btn-danger px-5"
//                         disabled={loading}
//                       >
//                         {loading ? "Logging in..." : "Login"}
//                       </button>
//                     </div>
//                   </div>
//                 </form>

//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// export default Login;


import React, { useState } from "react";
import Navbar from "./Navbar";
import { useNavigate, Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

function Login() {
  const [formData, setFormData] = useState({
    user_type: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle login
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("http://127.0.0.1:8000/api/login/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        // ✅ Save tokens and user info
        localStorage.setItem("token", data.access || data.token || "");
        localStorage.setItem("refresh", data.refresh || "");
        localStorage.setItem("user_type", formData.user_type);
        localStorage.setItem("user_id", data.user_id);

        alert(data.message || "Login successful!");

        // 🔁 Redirect based on user type
        if (formData.user_type === "Donor") navigate("/donordash");
        else if (formData.user_type === "Doctor") navigate("/doctordash");
        else if (formData.user_type === "Hospital") navigate("/hospitaldash");
      } else {
        alert(data.error || "Invalid credentials");
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div id="content-wrapper">
        <div className="py-4 ">
          <div className="row justify-content-center ">
            <div className="col-lg-10 col-md-12 ">
              <div className="mt-5 p-4 ">
                <h3 className="text-center mb-4">
                  <i className="bi bi-person-circle me-2"></i>User Login
                </h3>

                <form onSubmit={handleSubmit}>
                  <div className="row d-flex justify-content-center">
                    {/* User Type */}
                    <div className="col-md-8 mb-3">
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

                    {/* Email */}
                    <div className="col-md-8 mb-3">
                      <label className="form-label">Email</label>
                      <input
                        type="email"
                        name="email"
                        className="form-control"
                        placeholder="Enter email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    {/* Password */}
                    <div className="col-md-8 mb-3">
                      <label className="form-label">Password</label>
                      <input
                        type="password"
                        name="password"
                        className="form-control"
                        placeholder="Enter your password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    {/* Buttons */}
                    <div className="d-flex justify-content-around mt-3 align-items-center">
                      <Link className="text-decoration-none" to="/forget-password">
                        Forgot password?
                      </Link>
                      <button
                        type="submit"
                        className="btn btn-danger px-5"
                        disabled={loading}
                      >
                        {loading ? "Logging in..." : "Login"}
                      </button>
                    </div>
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

export default Login;




