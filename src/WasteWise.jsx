
import React, { useState, useEffect } from 'react';
import WasteDataDashboard from './WasteDataDashboard';

const WasteWise = () => {
  const [creditPoints, setCreditPoints] = useState(120);
  const [activeTab, setActiveTab] = useState('home');
  const [greeting, setGreeting] = useState('');

  // This useEffect hook will run once and fetch data from your server
  useEffect(() => {
    fetch('http://localhost:3001/api/greeting')
      .then(response => response.json())
      .then(data => {
        setGreeting(data.message); 
      })
      .catch(error => console.error('Error fetching data:', error));
  }, []);

  const handleRedeem = () => {
    alert("Redeem points functionality coming soon!");
  };

  const handleWetWasteClick = () => {
    alert("Navigating to Wet Waste details...");
  };

  const handleDryWasteClick = () => {
    alert("Navigating to Dry Waste details...");
  };

  const setActiveTabBasedOnClick = (tabName) => {
    setActiveTab(tabName);
  };

  return (
    <div className="page-background">
      <div className="mobile-container">
        <div className="wastewise-container">
          
          {/* Header */}
          <div className="wastewise-header">
            <div style={{ width: '24px' }}></div>
            <h1>WasteWise</h1>
            <div className="wastewise-bell-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" stroke="#666" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M13.73 21a2 2 0 0 1-3.46 0" stroke="#666" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
          </div>

          {/* Main Content */}
          <div className="wastewise-content">
          <WasteDataDashboard />
            {/* Display the message from the server here */}
            {/*greeting && <h3 style={{ textAlign: 'center', color: '#0056b3', marginBottom: '20px' }}>{greeting}</h3>*/}

            {/* Score Card */}
            {<div className="wastewise-card score-card">
              <p>Your Segregation Score</p>
              <div className="score-number">82%</div>
              <p className="score-message">Good job applying correct segregation!</p>
            </div>}

            {/* Credit Points Card */}
            <div className="wastewise-card">
              <h2 className="card-title">Credit Points</h2>
              <div className="credit-points-content">
                <div className="credit-points-left">
                  <div className="credit-points-number">{creditPoints}</div>
                  <p className="credit-points-text">Redeem for rewards</p>
                </div>
                <button className="redeem-button" onClick={handleRedeem}>Redeem</button>
              </div>
            </div>

            {/* Waste Details Card */}
            
            <div className="wastewise-card">
            
              <h2 className="card-title">Waste Details</h2>
              <div className="waste-details-row" onClick={handleWetWasteClick}>
                <span className="waste-type">Wet Waste</span>
                <div className="waste-amount-container">
                  <span className="waste-amount">4.2 kg</span>
                  <svg className="arrow-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
              </div>
              <div className="waste-details-row" onClick={handleDryWasteClick}>
                <span className="waste-type">Dry Waste</span>
                <div className="waste-amount-container">
                  <span className="waste-amount">3.8 kg</span>
                  <svg className="arrow-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
              </div>
            </div> 
          </div> 

          {/* Bottom Navigation */}
          <div className="bottom-navigation">
            <div className={`nav-item ${activeTab === 'home' ? 'active' : ''}`} onClick={() => setActiveTab('home')}>
              <svg className="nav-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><polyline points="9,22 9,12 15,12 15,22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              <span className="nav-label">Home</span>
            </div>
            <div className={`nav-item ${activeTab === 'report' ? 'active' : ''}`} onClick={() => setActiveTab('report')}>
              <div className="nav-icon-container">
                <svg className="nav-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><polyline points="14,2 14,8 20,8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><line x1="16" y1="13" x2="8" y2="13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><line x1="16" y1="17" x2="8" y2="17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><polyline points="10,9 9,9 8,9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
              <span className="nav-label">Report</span>
            </div>
            <div className={`nav-item ${activeTab === 'profile' ? 'active' : ''}`} onClick={() => setActiveTab('profile')}>
              <svg className="nav-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              <span className="nav-label">Profile</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WasteWise;