// import Login from './Component/Login'
// import Navbar from './Component/Navbar'
// import { Routes, Route } from 'react-router-dom'
// import 'bootstrap/dist/css/bootstrap.min.css';
// import 'bootstrap/dist/js/bootstrap.bundle.min.js';
// import { useEffect } from "react";
// import { useSelector, useDispatch } from "react-redux";
// import { loginSuccess, authChecked } from "./SessionManagement/authSlice";
// import CustomerMasterForm from './Component/CustomerMasterForm';
// import CustomerOnboardingForm from './Component/CustomerOnboardingForm';

// const App = () => {

//   const dispatch = useDispatch();
//   const authLoaded = useSelector((state) => state.auth.authLoaded);

//   useEffect(() => {
//     const loadUser = async () => {
//       try {
//         const res = await fetch("http://localhost:8181/auth/v1/me", {
//           credentials: "include",
//         });

//         if (res.ok) {
//           const data = await res.json();
//           dispatch(loginSuccess(data));
//         } else {
//           dispatch(authChecked());
//         }
//       } catch {
//         dispatch(authChecked());
//       }
//     };

//     loadUser();
//   }, [dispatch]);

//   // 🔒 BLOCK UI until auth check finishes
//   if (!authLoaded) {
//     return <div style={{ padding: 20 }}>Loading...</div>;
//   }

//   return (
//     <>
//       <Routes>
//         <Route path="/" element={<Login />} />
//         <Route path="/navbar" element={<Navbar />} />
//       </Routes>
      
//       <Routes>
//         <Route path="/customer-master" element={<CustomerOnboardingForm />} />
//       </Routes>
//     </>

//   )
// }

// export default App


import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Routes, Route } from 'react-router-dom';

import Login from './Component/Login';
import Navbar from './Component/Navbar';
import CustomerOnboardingForm from './Component/CustomerOnboardingForm';
import ProtectedRoute from './Component/ProtectedRoute';

import { loginSuccess, authChecked } from "./SessionManagement/authSlice";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

const App = () => {
  const dispatch = useDispatch();
  const authLoaded = useSelector((state) => state.auth.authLoaded);

  // 🔁 Restore session on page refresh
  useEffect(() => {
    const loadUser = async () => {
      try {
        const res = await fetch("http://localhost:8181/auth/v1/me", {
          credentials: "include",
        });
        if (res.ok) {
          const data = await res.json();
          dispatch(loginSuccess(data));
        } else {
          dispatch(authChecked());
        }
      } catch {
        dispatch(authChecked());
      }
    };
    loadUser();
  }, [dispatch]);

  // ⛔ Block UI until auth check finishes
  if (!authLoaded) {
    return <div style={{ padding: 20 }}>Loading...</div>;
  }

  return (
    <Routes>
      {/* PUBLIC ROUTES */}
      <Route path="/" element={<Login />} />

      {/* PROTECTED ROUTES */}
      <Route element={<ProtectedRoute><Navbar /></ProtectedRoute>}>
        <Route path="/navbar" element={<div />} />
        <Route path="/customer-master" element={<CustomerOnboardingForm />} />
      </Route>

      {/* Optional unauthorized page */}
      <Route path="/unauthorized" element={<div>Access Denied</div>} />
    </Routes>
  );
};

export default App;
