// import React, { useEffect, useState } from "react";
// import { DoctorSidebar, DonorSidebar, HospitalSidebar } from "./DashSidebar";

// function Profile() {
//   const [profile, setProfile] = useState(null);
//   const [loading, setLoading] = useState(true);

//   const role = localStorage.getItem("user_type")?.toLowerCase(); // 'donor', 'doctor', 'hospital'
//   const userId = localStorage.getItem("user_id");
//   const token = localStorage.getItem("token");

//   useEffect(() => {
//     if (!role || !userId) return;

//     const fetchProfile = async () => {
//       setLoading(true);
//       let endpoint = "";

//       if (role === "donor") endpoint = `http://127.0.0.1:8000/api/donor/`;
//       else if (role === "doctor") endpoint = `http://127.0.0.1:8000/api/doctor/${userId}`;
//       else if (role === "hospital") endpoint = `http://127.0.0.1:8000/api/hospital/${userId}`;

//       console.log("Fetching profile from:", endpoint);

//       try {
//         const res = await fetch(endpoint, {
//           headers: token ? { Authorization: `Bearer ${token}` } : {},
//         });

//         if (!res.ok) {
//           throw new Error(`HTTP ${res.status}`);
//         }

//         const data = await res.json();
//         console.log("Profile data:", data);
//         setProfile(data);
//       } catch (err) {
//         console.error("Fetch profile error:", err);
//         setProfile(null);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchProfile();
//   }, [role, userId, token]);

//   if (loading) {
//     return <div className="container py-4">Loading...</div>;
//   }

//   if (!profile) {
//     return <div className="container py-4 text-danger">No profile data found.</div>;
//   }

//   const roleTitle = role?.charAt(0).toUpperCase() + role?.slice(1);

//   return (
//     <>
//       {role === "donor" && <DonorSidebar />}
//       {role === "doctor" && <DoctorSidebar />}
//       {role === "hospital" && <HospitalSidebar />}
//       <div className="container py-4">
//         {/* Header */}
//         <div id="content-wrapper" className="d-flex justify-content-between align-items-center mb-4">
//           <h1 className="h2 fw-bold mb-0">{roleTitle} Profile</h1>
//           <div className="d-flex align-items-center">
//             <span className="me-2 text-muted small">
//               {profile?.name || profile?.hospitalName || profile?.specialization}
//             </span>
//             <img
//               src={profile?.avatarUrl || "https://via.placeholder.com/36"}
//               alt="avatar"
//               style={{ width: 36, height: 36, borderRadius: "50%", objectFit: "cover" }}
//             />
//           </div>
//         </div>

//         {/* Profile Card */}
//         <div className="profile-card position-relative p-3 rounded-3 shadow-sm bg-white">
//           <button className="btn btn-primary btn-sm position-absolute" style={{ right: 16, top: 16 }}>
//             Edit Profile
//           </button>

//           <div className="row g-3 align-items-center">
//             <div className="col-auto">
//               <img
//                 src={profile?.avatarUrl || "https://via.placeholder.com/110"}
//                 alt="Avatar"
//                 className="rounded-circle"
//                 style={{ width: 110, height: 110, objectFit: "cover", border: "6px solid #f1f7fa" }}
//               />
//             </div>

//             <div className="col-md-7">
//               <h2 className="h4 mb-1">
//                 {profile?.name || profile?.hospitalName || profile?.specialization}
//               </h2>
//               <div className="text-muted mb-2">
//                 ID:{" "}
//                 <span className="text-dark">
//                   {profile?.id || profile?.hospitalId || profile?.doctorId}
//                 </span>
//               </div>

//               <div className="row">
//                 <div className="col-12 col-sm-6 mb-2 mb-sm-0">
//                   <div className="text-muted small">Phone</div>
//                   <div>{profile?.phone}</div>
//                 </div>
//                 <div className="col-12 col-sm-6">
//                   <div className="text-muted small">Email</div>
//                   <div>{profile?.email || profile?.contactEmail}</div>
//                 </div>
//               </div>

//               {/* Additional info based on role */}
//               {role === "doctor" && (
//                 <div className="mt-2">
//                   <div className="text-muted small">Specialization</div>
//                   <div>{profile?.specialization}</div>
//                 </div>
//               )}
//               {role === "hospital" && (
//                 <div className="mt-2">
//                   <div className="text-muted small">Blood Stock</div>
//                   <div>{profile?.bloodStock}</div>
//                 </div>
//               )}
//             </div>

//             {/* Donor-specific blood info */}
//             {role === "donor" && (
//               <div className="col-md-3 d-flex justify-content-md-end">
//                 <div
//                   className="blood-box text-center p-3 rounded-2"
//                   style={{ minWidth: 140, background: "linear-gradient(180deg,#eaf7ff 0%, #fff 100%)" }}
//                 >
//                   <div className="text-muted small">Blood Type</div>
//                   <div className="fw-bold display-6" style={{ fontSize: "2.2rem" }}>
//                     {profile?.bloodType}
//                   </div>
//                   <div className="text-muted small mt-2">Next Donation</div>
//                   <div className="fw-semibold">{profile?.nextDonation}</div>
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>

//         {/* Donation History for Donor */}
//         {role === "donor" && profile?.donationHistory?.length > 0 && (
//           <div className="mt-4">
//             <h2 className="h5 mb-3">Donation History</h2>
//             <table className="table table-bordered align-middle">
//               <thead className="table-light">
//                 <tr>
//                   <th>Date</th>
//                   <th>Blood Type</th>
//                   <th>Units</th>
//                   <th>Status</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {profile.donationHistory.map((donation, i) => (
//                   <tr key={i}>
//                     <td>{donation?.date}</td>
//                     <td>{donation?.bloodType}</td>
//                     <td>{donation?.units}</td>
//                     <td
//                       className={
//                         donation?.status === "Completed"
//                           ? "text-success"
//                           : donation?.status === "Cancelled"
//                           ? "text-danger"
//                           : "text-warning"
//                       }
//                     >
//                       {donation?.status}
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </div>
//     </>
//   );
// }

// export default Profile;



import React, { useEffect, useState } from "react";
import { DoctorSidebar, DonorSidebar, HospitalSidebar } from "./DashSidebar";

function Profile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  const role = localStorage.getItem("user_type")?.toLowerCase(); // 'donor', 'doctor', 'hospital'
  const userId = localStorage.getItem("user_id");
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!role || !userId) return;

    const fetchProfile = async () => {
      setLoading(true);
      let endpoint = "";

      // ✅ Fix: include userId for donor endpoint also
      if (role === "donor") endpoint = `http://127.0.0.1:8000/api/donor/${userId}/`;
      else if (role === "doctor") endpoint = `http://127.0.0.1:8000/api/doctor/${userId}/`;
      else if (role === "hospital") endpoint = `http://127.0.0.1:8000/api/hospital/${userId}/`;

      console.log("Fetching profile from:", endpoint);

      try {
        // ✅ Always send Authorization header with Bearer token
        const res = await fetch(endpoint, {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }

        const data = await res.json();
        console.log("Profile data:", data);
        setProfile(data);
      } catch (err) {
        console.error("Fetch profile error:", err);
        setProfile(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [role, userId, token]);

  if (loading) {
    return <div className="container py-4">Loading...</div>;
  }

  if (!profile) {
    return <div className="container py-4 text-danger">No profile data found.</div>;
  }

  const roleTitle = role?.charAt(0).toUpperCase() + role?.slice(1);

  return (
    <>
      {role === "donor" && <DonorSidebar />}
      {role === "doctor" && <DoctorSidebar />}
      {role === "hospital" && <HospitalSidebar />}

      <div className="container py-4">
        {/* Header */}
        <div
          id="content-wrapper"
          className="d-flex justify-content-between align-items-center mb-4"
        >
          <h1 className="h2 fw-bold mb-0">{roleTitle} Profile</h1>
          <div className="d-flex align-items-center">
            <span className="me-2 text-muted small">
              {profile?.name || profile?.hospitalName || profile?.specialization}
            </span>
            <img
              src={profile?.avatarUrl || "https://via.placeholder.com/36"}
              alt="avatar"
              style={{
                width: 36,
                height: 36,
                borderRadius: "50%",
                objectFit: "cover",
              }}
            />
          </div>
        </div>

        {/* Profile Card */}
        <div className="profile-card position-relative p-3 rounded-3 shadow-sm bg-white">
          <button
            className="btn btn-primary btn-sm position-absolute"
            style={{ right: 16, top: 16 }}
          >
            Edit Profile
          </button>

          <div className="row g-3 align-items-center">
            <div className="col-auto">
              <img
                src={profile?.avatarUrl || "https://via.placeholder.com/110"}
                alt="Avatar"
                className="rounded-circle"
                style={{
                  width: 110,
                  height: 110,
                  objectFit: "cover",
                  border: "6px solid #f1f7fa",
                }}
              />
            </div>

            <div className="col-md-7">
              <h2 className="h4 mb-1">
                {profile?.name || profile?.hospitalName || profile?.specialization}
              </h2>
              <div className="text-muted mb-2">
                ID:{" "}
                <span className="text-dark">
                  {profile?.id || profile?.hospitalId || profile?.doctorId}
                </span>
              </div>

              <div className="row">
                <div className="col-12 col-sm-6 mb-2 mb-sm-0">
                  <div className="text-muted small">Phone</div>
                  <div>{profile?.phone}</div>
                </div>
                <div className="col-12 col-sm-6">
                  <div className="text-muted small">Email</div>
                  <div>{profile?.email || profile?.contactEmail}</div>
                </div>
              </div>

              {/* Additional info based on role */}
              {role === "doctor" && (
                <div className="mt-2">
                  <div className="text-muted small">Specialization</div>
                  <div>{profile?.specialization}</div>
                </div>
              )}
              {role === "hospital" && (
                <div className="mt-2">
                  <div className="text-muted small">Blood Stock</div>
                  <div>{profile?.bloodStock}</div>
                </div>
              )}
            </div>

            {/* Donor-specific blood info */}
            {role === "donor" && (
              <div className="col-md-3 d-flex justify-content-md-end">
                <div
                  className="blood-box text-center p-3 rounded-2"
                  style={{
                    minWidth: 140,
                    background: "linear-gradient(180deg,#eaf7ff 0%, #fff 100%)",
                  }}
                >
                  <div className="text-muted small">Blood Type</div>
                  <div className="fw-bold display-6" style={{ fontSize: "2.2rem" }}>
                    {profile?.bloodType}
                  </div>
                  <div className="text-muted small mt-2">Next Donation</div>
                  <div className="fw-semibold">{profile?.nextDonation}</div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Donation History for Donor */}
        {role === "donor" && profile?.donationHistory?.length > 0 && (
          <div className="mt-4">
            <h2 className="h5 mb-3">Donation History</h2>
            <table className="table table-bordered align-middle">
              <thead className="table-light">
                <tr>
                  <th>Date</th>
                  <th>Blood Type</th>
                  <th>Units</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {profile.donationHistory.map((donation, i) => (
                  <tr key={i}>
                    <td>{donation?.date}</td>
                    <td>{donation?.bloodType}</td>
                    <td>{donation?.units}</td>
                    <td
                      className={
                        donation?.status === "Completed"
                          ? "text-success"
                          : donation?.status === "Cancelled"
                          ? "text-danger"
                          : "text-warning"
                      }
                    >
                      {donation?.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}

export default Profile;

