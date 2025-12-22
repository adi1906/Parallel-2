

// import React, { useState } from 'react';
// import '../ComponentCss/Login.css';
// import { useNavigate } from "react-router-dom";
// import { useDispatch } from 'react-redux';
// import { loginSuccess } from '../SessionManagement/authSlice';
// import { getDeviceId } from '../Utils/deviceId.js';

// const Login = () => {
//   const deviceId = getDeviceId();
//   const [formData, setFormData] = useState({ username: '', password: '' });
//   const [statusMessage, setStatusMessage] = useState('');
//   const [isLoading, setIsLoading] = useState(false);

//   const navigate = useNavigate();
//   const dispatch = useDispatch();

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//     setStatusMessage('');
//   };

//   const handleLogin = async (e) => {
//     e.preventDefault();

//     if (!formData.username || !formData.password) {
//       setStatusMessage("❌ Please enter username and password");
//       return;
//     }

//     setIsLoading(true);
//     setStatusMessage("🔄 Logging in...");

//     try {
//       const response = await fetch("http://localhost:8181/auth/v1/login", {
//         method: "POST",
//         credentials: "include",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           cuserId: formData.username,
//           cpassword: formData.password,
//           deviceId: deviceId,
//         }),
//       });

//       if (response.status === 403) {
//         setStatusMessage("❌ Login blocked: This account is locked to another device.");
//         setIsLoading(false);
//         return;
//       }

//       if (!response.ok) {
//         setStatusMessage("❌ Invalid username or password");
//         setIsLoading(false);
//         return;
//       }

//       const data = await response.json();

//       if (data && data.userId) {
//         dispatch(loginSuccess(data));
//         setStatusMessage("✅ Login successful! Redirecting...");
//         setTimeout(() => navigate("/navbar"), 500);
//       } else {
//         setStatusMessage("❌ Login failed. Please try again.");
//       }

//     } catch (error) {
//       console.error("Login error:", error);
//       setStatusMessage("❌ Server error. Please try again.");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleCancel = () => {
//     setFormData({ username: "", password: "" });
//     setStatusMessage("");
//   };

//   return (
//     <main className="login-container">
//       <header className="login-header">
//         <h1 className="login-title">Utkarsh</h1>
//         <p className="login-subtitle">
//           Computerized Accounting System for Cooperative Societies
//         </p>
//         <p className="login-society">
//           Ajitdada Pawar Rural Biger Sheti Cooperative Society Limited
//         </p>
//       </header>

//       <section className="login-card">
//         {statusMessage && <div className="status-message">{statusMessage}</div>}

//         <form onSubmit={handleLogin} noValidate>
//           <div className="form-group">
//             <label htmlFor="username" className="form-label">Username</label>
//             <input
//               type="text"
//               id="username"
//               name="username"
//               className="form-input"
//               value={formData.username}
//               onChange={handleChange}
//               disabled={isLoading}
//               required
//               autoComplete="username"
//             />
//           </div>

//           <div className="form-group">
//             <label htmlFor="password" className="form-label">Password</label>
//             <input
//               type="password"
//               id="password"
//               name="password"
//               className="form-input"
//               value={formData.password}
//               onChange={handleChange}
//               disabled={isLoading}
//               required
//               autoComplete="current-password"
//             />
//           </div>

//           <div className="button-row">
            
//             <button type="submit" className="btn btn-login" disabled={isLoading}>
//               {isLoading ? "Logging in..." : "Login"}
//             </button>

//             <button
//               type="button"
//               className="btn btn-cancel"
//               onClick={handleCancel}
//               disabled={isLoading}
//             >
//               Cancel
//             </button>
//           </div>
//         </form>
//       </section>
//     </main>
//   );
// };

// export default Login;


import React, { useState } from 'react';
import '../ComponentCss/Login.css';
import { useNavigate } from "react-router-dom";
import { useDispatch } from 'react-redux';
import { loginSuccess } from '../SessionManagement/authSlice';
import { getDeviceId } from '../Utils/deviceId.js';

const Login = () => {
  const deviceId = getDeviceId();
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [statusMessage, setStatusMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setStatusMessage('');
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!formData.username || !formData.password) {
      setStatusMessage("❌ Please enter username and password");
      return;
    }

    setIsLoading(true);
    setStatusMessage("🔄 Logging in...");

    try {
      const response = await fetch("http://localhost:8181/auth/v1/login", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cuserId: formData.username,
          cpassword: formData.password,
          deviceId
        }),
      });

      if (response.status === 403) {
        setStatusMessage("❌ Login blocked: This account is locked to another device.");
        return;
      }

      if (!response.ok) {
        setStatusMessage("❌ Invalid username or password");
        return;
      }

      const data = await response.json();

      if (data?.userId) {
        dispatch(loginSuccess(data));
        setStatusMessage("✅ Login successful! Redirecting...");
        setTimeout(() => navigate("/navbar"), 500);
      } else {
        setStatusMessage("❌ Login failed.");
      }

    } catch (error) {
      console.error(error);
      setStatusMessage("❌ Server error.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData({ username: "", password: "" });
    setStatusMessage("");
  };

  return (
    <main className="login-container">
      <header className="login-header">
        <h1 className="login-title">Utkarsh</h1>
        <p className="login-subtitle">
          Computerized Accounting System for Cooperative Societies
        </p>
        <p className="login-society">
          Ajitdada Pawar Rural Biger Sheti Cooperative Society Limited
        </p>
      </header>

      <section className="login-card">
        {statusMessage && <div className="status-message">{statusMessage}</div>}

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label className="form-label">Username</label>
            <input
              className="form-input"
              name="username"
              value={formData.username}
              onChange={handleChange}
              disabled={isLoading}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-input"
              name="password"
              value={formData.password}
              onChange={handleChange}
              disabled={isLoading}
            />
          </div>

          <div className="button-row">
            <button type="submit" className="btn btn-login" disabled={isLoading}>
            {isLoading ? "Logging in..." : "Login"}
            </button>

            <button type="button" className="btn btn-cancel" onClick={handleCancel} disabled={isLoading}>
              Cancel
            </button>
          </div>
        </form>
      </section>
    </main>
  );
};

export default Login;
