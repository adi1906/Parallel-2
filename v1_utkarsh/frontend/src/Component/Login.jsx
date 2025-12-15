import React, { useState } from 'react';
import '../ComponentCss/Login.css';
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [statusMessage, setStatusMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setStatusMessage('');
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    // Validate input fields
    if (!formData.username || !formData.password) {
      setStatusMessage("❌ Please enter username and password");
      return;
    }

    setIsLoading(true);
    setStatusMessage('🔄 Logging in...');

    try {
      const response = await fetch('http://localhost:8181/auth/v1/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cuserId: formData.username,
          cpassword: formData.password,
        })
      });

      // Check if response is OK
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      // ✅ Check if user data is not null
      if (data != null && data !== undefined) {
        console.log("Login successful:", data);
        
        // Store user data in localStorage (optional)
        localStorage.setItem('user', JSON.stringify(data));
        localStorage.setItem('username', data.cuserName || formData.username);
        
        setStatusMessage("✅ Login successful! Redirecting...");
        
        // Redirect to dashboard after short delay
        setTimeout(() => {
            navigate("/navbar"); 
          
        }, 0);
      } else {
        // User data is null - login failed
        setStatusMessage("❌ Invalid credentials. Please try again.");
      }

    } catch (error) {
      console.error('Login error:', error);
      setStatusMessage("❌ Login failed. Please check your credentials and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData({ username: '', password: '' });
    setStatusMessage('');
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
        {/* Status Message */}
        {statusMessage && (
          <div className="status-message">
            {statusMessage}
          </div>
        )}

        <form onSubmit={handleLogin} noValidate>
          <div className="form-group">
            <label htmlFor="username" className="form-label">
              Username
            </label>
            <input
              type="text"
              id="username"
              name="username"
              className="form-input"
              value={formData.username}
              onChange={handleChange}
              disabled={isLoading}
              required
              autoComplete="username"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password" className="form-label">
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              className="form-input"
              value={formData.password}
              onChange={handleChange}
              disabled={isLoading}
              required
              autoComplete="current-password"
            />
          </div>

          <div className="button-row">
            <button 
              type="submit" 
              className="btn btn-login"
              disabled={isLoading}
            >
              {isLoading ? 'Logging in...' : 'Login'}
            </button>

            <button 
              type="button" 
              className="btn btn-cancel" 
              onClick={handleCancel}
              disabled={isLoading}
            >
              Cancel
            </button>
          </div>
        </form>
      </section>
    </main>
  );
};

export default Login;