// import React from 'react'
// import Navbar from './Navbar'
// import "bootstrap/dist/css/bootstrap.min.css";
// import "bootstrap-icons/font/bootstrap-icons.css";
// import doctor from "../assets/image/doctor.png";
// import donor from "../assets/image/donor.png";
// import hospital from "../assets/image/hospital.png";
// import banner from "../assets/image/banner1.jpg";





// function Home() {
//   return (

//     <div>
//       <Navbar/>
    

//     <div id="content-wrapper">
    
       
        
          
        
      
//       <section className="  text-center pt-3 mt-5">
//         <h2 className="fw-bold home-text" >Save Lives by Donating Blood</h2>
//         <p className="text-muted">
//           Connect Doctors, Hospitals, and Donors in real-time. Find available
//           blood units nearby instantly and make emergency requests.
//         </p>
//       </section>

      
      

//       <div className="container py-4 mt-5">
//         <div className="row g-4 text-center ms-5 me-5">
        
//           <div className="col-md-4">
//             <div className="card p-4 shadow-sm ">
//               <img
//                             src={doctor}
//                             alt="Logo"
//                             style={{height:"200px"}}
//                           />
//               <h5 className="mt-3 fw-bold">Doctors</h5>
//               <p className="text-muted">
//                 Search blood availability, request units, and save patient lives
//                 faster
//               </p>
//             </div>
//           </div>

       
//           <div className="col-md-4">
//             <div className="card p-4 shadow-sm ">
//               <img
//                             src={donor}
//                             alt="Logo"
//                             style={{height:"200px"}}
//                           />
//               <h5 className="mt-3 fw-bold">Donors</h5>
//               <p className="text-muted">
//                 Register as a donor and get notified when your blood group is
//                 needed
//               </p>
//             </div>
//           </div>

//           <div className="col-md-4">
//             <div className="card p-4 shadow-sm ">
//               <img
//                             src={hospital}
//                             alt="Logo"
//                             style={{height:"200px"}}
//                           />
//               <h5 className="mt-3 fw-bold">Hospitals</h5>
//               <p className="text-muted">
//                 Update blood stock in real-time and respond to emergency
//                 requests
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
      
//       </div>
//     </div>
//   );
// }

// export default Home;



import React from 'react';
import Navbar from './Navbar';
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import doctor from "../assets/image/doctor.png";
import donor from "../assets/image/donor.png";
import hospital from "../assets/image/hospital.png";

function Home() {
  return (
    <div className="home-page">
      <Navbar/>

      {/* Animated Background */}
      <div className="animated-bg"></div>
      <div className="particles-bg"></div>

      <div id="content-wrapper" className="position-relative text-center">

        {/* Hero Section */}
        <section className="pt-5 mt-4 hero-section">
          <h2 className="fw-bold home-text ">Save Lives by Donating Blood</h2>
          <p className="text-light fs-5">
            Connect Doctors, Hospitals, and Donors in real-time. Find available
            blood units nearby instantly and make emergency requests.
          </p>
        </section>

        {/* Cards Section */}
        <div className="container p-5 mt-5">
          <div className="row g-4 justify-content-center">

            <div className="col-md-4">
              <div className="card p-4 shadow-lg card-hover">
                <img src={doctor} alt="Doctors" style={{height:"200px"}} className="mx-auto d-block"/>
                <h5 className="mt-3 fw-bold text-danger">Doctors</h5>
                <p className="text-muted">
                  Search blood availability, request units, and save patient lives faster
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card p-4 shadow-lg card-hover">
                <img src={donor} alt="Donors" style={{height:"200px"}} className="mx-auto d-block"/>
                <h5 className="mt-3 fw-bold text-danger">Donors</h5>
                <p className="text-muted">
                  Register as a donor and get notified when your blood group is needed
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card p-4 shadow-lg card-hover">
                <img src={hospital} alt="Hospitals" style={{height:"200px"}} className="mx-auto d-block"/>
                <h5 className="mt-3 fw-bold text-danger">Hospitals</h5>
                <p className="text-muted">
                  Update blood stock in real-time and respond to emergency requests
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Custom CSS */}
      <style>{`
        .home-page {
          position: relative;
          overflow: hidden;
        }

        /* Gradient background layer */
        .animated-bg {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(60deg, #ff3f33, #ffbd33, #33ffbd, #3f33ff);
          background-size: 400% 400%;
          animation: gradientMove 30s linear infinite;
          filter: blur(120px);
          opacity: 0.6;
          z-index: 0;
        }

        .animated-bg::after {
          content: "";
          position: absolute;
          width: 100%;
          height: 100%;
          background: linear-gradient(120deg, #ff3f33, #33ffbd, #3f33ff, #ffbd33);
          background-size: 400% 400%;
          animation: gradientMove 45s linear infinite;
          opacity: 0.4;
          filter: blur(150px);
        }

        @keyframes gradientMove {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        /* Floating particle layer */
        .particles-bg {
          position: absolute;
          width: 100%;
          height: 100%;
          background: radial-gradient(circle, #fff 1px, transparent 1px);
          background-size: 25px 25px;
          animation: moveParticles 15s linear infinite;
          opacity: 0.15;
          z-index: 0;
        }

        @keyframes moveParticles {
          0% { background-position: 0 0; }
          100% { background-position: 1000px 1000px; }
        }

        #content-wrapper {
          position: relative;
          z-index: 1;
        }

        .hero-section h2 {
          color:
          text-shadow: 2px 2px 10px rgba(0,0,0,0.4);
        }

        .hero-section p {
          color: #f8f9fa;
          text-shadow: 1px 1px 5px rgba(0,0,0,0.3);
        }

        .card-hover {
          transition: transform 0.5s ease, box-shadow 0.5s ease;
          border-radius: 20px;
          background: rgba(255, 255, 255, 0.9);
        }

        .card-hover:hover {
          transform: translateY(-15px) rotate(1deg);
          box-shadow: 0 15px 35px rgba(220, 53, 69, 0.5);
        }
      `}</style>
    </div>
  );
}

export default Home;



