import React from "react";
import { Router , Routes, Route } from "react-router-dom";
import Home from "./Component/Home";
import DoctorRegister from "./Component/DoctorRegister";
import HospitalRegister from "./Component/HospitalRegister";
import DonorRegister from "./Component/DonorRegister";
import Login from "./Component/Login";
import './App.css'
import Search from "./Component/Search";
import ForgotPassword from "./Component/ForgetPassword";
import DonorDash from "./Component/DonorDash";
import DoctorDash from "./Component/DoctorDash";
import HospitalDash from "./Component/HospitalDash";
import Profile from "./Component/Profile";
import About from "./Component/About";




function App() {
  return (
    
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/register/doctor" element={< DoctorRegister/>} />
        <Route path="/register/hospital" element={<HospitalRegister/>} />
        <Route path="/donor" element={< DonorRegister/>} />
        <Route path="/login" element={< Login/>} />
        <Route path="/search" element={< Search/>} />
        <Route path="/forget-password" element={<ForgotPassword />} />
        <Route path="/donordash" element={<DonorDash/>} />
        <Route path="/doctordash" element={<DoctorDash />} />
        <Route path="/hospitaldash" element={<HospitalDash />} />
        <Route path="/Profile" element={<Profile />} />
      </Routes>
       
       
  );
}

export default App;
