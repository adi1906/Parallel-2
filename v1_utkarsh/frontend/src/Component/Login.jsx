// for jwt errors other wise above code working fine

import { useState } from 'react';
import '../ComponentCss/Login.css';
import { useNavigate } from "react-router-dom";
import { useDispatch } from 'react-redux';
import { loginSuccess } from '../SessionManagement/authSlice';
import { getDeviceId } from '../Utils/deviceId.js';
import { useTranslation } from "react-i18next";
import { allowNumberOnly } from "../validation/validator";
import 'bootstrap-icons/font/bootstrap-icons.css'; // Ensure icons are loaded

const Login = () => {
  const deviceId = getDeviceId();
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [statusMessage, setStatusMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { t } = useTranslation();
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
      setStatusMessage("Please enter username and password");
      return;
    }

    setIsLoading(true);
    setStatusMessage("Logging in...");

    try {
      const response = await fetch("http://localhost:8181/auth/v1/login", {
        method: "POST",
        credentials: "include", // ✅ important to send/receive HttpOnly cookie
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cuserId: formData.username,
          cpassword: formData.password,
          deviceId: "NULL",
        }),
      });

      if (response.status === 403) {
        setStatusMessage("Login blocked: This account is locked to another device.");
        return;
      }

      if (response.status === 401) {
        setStatusMessage("Invalid username or password");
        return;
      }

      if (!response.ok) {
        setStatusMessage("Login failed.");
        return;
      }

      const data = await response.json();
      localStorage.setItem("role", data.cuserStat);
      localStorage.setItem("branchId", data.branchId);
      localStorage.setItem("bankCode", data.cbankId);
      localStorage.setItem("bankId", data.bankId)
      if (data?.userId) {
        dispatch(loginSuccess(data));
        // setStatusMessage("✅ Login successful! Redirecting...");
        setStatusMessage(t("loginSuccess"));

        setTimeout(() => navigate("/navbar"), 800);
      }

    } catch (error) {
      console.error(error);
      setStatusMessage(t("serverError"));
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData({ username: "", password: "" });
    setStatusMessage("");
  };

  return (
    <main className="login-container-modern">
      <div className="login-overlay"></div>

      <section className="login-card-modern">
        <header className="login-header-modern">
          <div className="brand-logo">
            <i className="bi bi-bank2"></i>
          </div>
          <h1 className="login-title-modern">Utkarsh</h1>
          <p className="login-subtitle-modern">Computerized Accounting System</p>
          <p className="login-society-modern">Ajitdada Pawar Rural Bigar Sheti Cooperative Society Limited</p>
        </header>

        {statusMessage && <div className={`status-message-modern ${statusMessage.includes("success") || statusMessage.includes("Logging") ? "info" : "error"}`}>{statusMessage}</div>}

        <form onSubmit={handleLogin} className="login-form-modern">

          <div className="input-group-modern">
            <span className="input-icon"><i className="bi bi-person-fill"></i></span>
            <div className="input-field-wrapper">
              <label className="floating-label">{t("username")}</label>
              <input
                className="form-input-modern"
                name="username"
                value={formData.username}
                onChange={handleChange}
                disabled={isLoading}
                onKeyDown={e => allowNumberOnly(e)}
                placeholder=" "
                autoComplete="username"
              />
            </div>
          </div>

          <div className="input-group-modern">
            <span className="input-icon"><i className="bi bi-lock-fill"></i></span>
            <div className="input-field-wrapper">
              <label className="floating-label">{t("password")}</label>
              <input
                type="password"
                className="form-input-modern"
                name="password"
                value={formData.password}
                onChange={handleChange}
                disabled={isLoading}
                placeholder=" "
                autoComplete="current-password"
              />
            </div>
          </div>

          <div className="button-row-modern">
            <button type="submit" className="reform-btn btn-primary-modern" disabled={isLoading}>
              {isLoading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                  {t("loggingIn")}...
                </>
              ) : (
                <>
                  <i className="bi bi-box-arrow-in-right"></i> <span>{t("login")}</span>
                </>
              )}
            </button>

            <button type="button" className="reform-btn btn-cancel-modern" onClick={handleCancel} disabled={isLoading}>
              <i className="bi bi-x-circle"></i> <span>{t("cancel")}</span>
            </button>
          </div>
        </form>

        <footer className="login-footer-modern">
          <p>&copy; 2026 Utkarsh Systems. Secure Login.</p>
        </footer>
      </section>
    </main>
  );
};

export default Login;