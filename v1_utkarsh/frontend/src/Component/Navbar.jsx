// import { useSelector, useDispatch } from "react-redux";
// import { logout } from "../SessionManagement/authSlice";
// import { useNavigate } from "react-router-dom";
// // import store from "../SessionManagement/store";

// const Navbar = () => {
//   // const user = useSelector((state) => state.auth.user);
//   // const username = useSelector((u) => u.auth.user?.userName || "Guest");

//   const { user, authLoaded } = useSelector((u) => u.auth);
//   const username = authLoaded ? user?.userName || "Guest" : "Loading...";

//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const handleLogout = async () => {
//     //  console.log("Before logout:", user); 
//     try {
//       //  Call backend logout to clear secure cookie
//       await fetch("http://localhost:8181/auth/v1/logout", {
//         method: "POST",
//         credentials: "include",
//       });
//     } catch (err) {
//       console.error("Logout error:", err);
//     }

//     //  Clear Redux user
//     dispatch(logout());
//     // console.log("After logout:", store.getState().auth.user);
//     //  Redirect to login
//     navigate("/");
//   };

//   return (
//     <nav className="navbar navbar-expand-lg navbar-dark bg-primary px-3">
//       <div className="container-fluid">

//         {/* LEFT MENU */}
//         <div className="navbar-nav me-auto">
//           <span className="nav-link active">Operation</span>

          
//           {/*  MASTER DROPDOWN */}
//           <div className="nav-item dropdown">
//             <span
//               className="nav-link dropdown-toggle"
//               role="button"
//               data-bs-toggle="dropdown"
//             >
//               Master
//             </span>

//             <ul className="dropdown-menu">
//               <li>
//                 <button
//                   className="dropdown-item"
//                   onClick={() => navigate("/customer-master")}
//                 >
//                   Customer Master
//                 </button>
//               </li>

//               <li>
//                 <button className="dropdown-item">Product Master</button>
//               </li>

//               <li>
//                 <button className="dropdown-item">Branch Master</button>
//               </li>
//             </ul>
//           </div>

//           <span className="nav-link">MIS</span>
//           <span className="nav-link">Reports</span>
//           <span className="nav-link">Quiz</span>
//           <span className="nav-link">SMS</span>
//           <span className="nav-link">System Tools</span>

//           {/* CONTROLS DROPDOWN */}
//           <div className="nav-item dropdown">
//             <span
//               className="nav-link dropdown-toggle"
//               role="button"
//               data-bs-toggle="dropdown"
//             >
//               Controls
//             </span>

//             <ul className="dropdown-menu">
//               <li>
//                 <button className="dropdown-item">Download Image</button>
//               </li>
//               <li>
//                 <button className="dropdown-item" onClick={handleLogout}>
//                   Logout
//                 </button>
//               </li>
//             </ul>
//           </div>
//         </div>

//         {/* RIGHT SIDE INFO */}
//         <div className="d-flex align-items-center text-white">
//           <span className="me-3">Earning Date: 31.05.2024</span>
//           <span className="me-3 border-start ps-3">Organization Information</span>
//           <span className="me-2">👤</span>
//           <span className="fw-bold">Hello, {username}</span>

//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;


import { useSelector, useDispatch } from "react-redux";
import { logout } from "../SessionManagement/authSlice";
import { useNavigate, Outlet } from "react-router-dom";

const Navbar = () => {
  const { user } = useSelector((u) => u.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await fetch("http://localhost:8181/auth/v1/logout", {
        method: "POST",
        credentials: "include",
      });
    } catch (err) {
      console.error(err);
    }
    dispatch(logout());
    navigate("/");
  };

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary px-3">
        <div className="container-fluid">
          <div className="navbar-nav me-auto">
            <span className="nav-link active">Operation</span>

            <div className="nav-item dropdown">
              <span className="nav-link dropdown-toggle" role="button" data-bs-toggle="dropdown">
                Master
              </span>
              <ul className="dropdown-menu">
                <li>
                  <button
                    className="dropdown-item"
                    onClick={() => navigate("/customer-master")}
                  >
                    Customer Master
                  </button>
                </li>
              </ul>
            </div>

            <div className="nav-item dropdown">
              <span className="nav-link dropdown-toggle" role="button" data-bs-toggle="dropdown">
                Controls
              </span>
              <ul className="dropdown-menu">
                <li>
                  <button className="dropdown-item" onClick={handleLogout}>
                    Logout
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="text-white fw-bold">
            Hello, {user?.userName}
          </div>
        </div>
      </nav>

      {/* 🔽 Nested protected routes render here */}
      <Outlet />
    </>
  );
};

export default Navbar;
