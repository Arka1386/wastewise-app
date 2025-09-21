import React, { useState } from 'react';

// Import all three of our page components
import Login from './Login';
import WasteWise from './WasteWise';
import AdminDashboard from './AdminDashboard';

// Import the CSS files
import './App.css';
import './Login.css';
import './AdminDashboard.css'; // Even if empty, it's good practice

function App() {
  // This is our new, smarter state. It can hold one of three values:
  // 'LOGGED_OUT', 'USER', or 'ADMIN'
  const [authStatus, setAuthStatus] = useState('LOGGED_OUT');

  // A single function to handle both login types
  const handleLogin = (role) => {
    if (role === 'user') {
      setAuthStatus('USER');
    } else if (role === 'admin') {
      setAuthStatus('ADMIN');
    }
  };

  // Use if/else statements to decide which component to render
  if (authStatus === 'USER') {
    return <WasteWise />;
  } else if (authStatus === 'ADMIN') {
    return <AdminDashboard />;
  } else {
    // If not a user or admin, they must be logged out
    return <Login onLogin={handleLogin} />;
  }
}

export default App;