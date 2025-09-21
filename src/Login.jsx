import React from 'react';
import './Login.css';

// Notice we are now accepting the "onLogin" function as a prop
const Login = ({ onLogin }) => {
  // The email/password fields are just visual for now.
  // We will handle their state later.

  return (
    <div className="login-container">
      <div className="login-card">
        <h1 className="app-title">WasteWise</h1>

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

          {/* This button now calls the onLogin function with 'user' */}
          <button className="login-button" onClick={() => onLogin('user')}>
            Login
          </button>
        </div>

        {/* This button now calls the onLogin function with 'admin' */}
        <button className="admin-login-link" onClick={() => onLogin('admin')}>
          Admin Login
        </button>
      </div>
    </div>
  );
};

export default Login;