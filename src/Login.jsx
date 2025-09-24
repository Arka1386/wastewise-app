import React from 'react';
import './Login.css';


const Login = ({ onLogin }) => {
  return (
    <div className="login-page-background">
      <div className="login-container">
        <div className="login-card">
          <img src="/swalog.png" alt="swach logo" className="header-logo" />
          
          <h2>Welcome Back!</h2>
          <p className="login-subtitle">Please enter your details to sign in.</p>

          <div className="login-form">
            <div className="input-group">
              <label htmlFor="email" className="input-label">Email</label>
              <input
                type="email"
                id="email"
                className="input-field"
                placeholder="Enter your email"
              />
            </div>

            <div className="input-group">
              <label htmlFor="password" className="input-label">Password</label>
              <input
                type="password"
                id="password"
                className="input-field"
                placeholder="Enter your password"
              />
            </div>

            <button className="login-button" onClick={() => onLogin('user')}>
              Login
            </button>
          </div>

          <button className="admin-login-link" onClick={() => onLogin('admin')}>
            Admin Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;