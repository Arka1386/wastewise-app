
import React from 'react';


const profileData = {
  appName: 'Swa-Tech',
  name: 'Aman Kumar Jha',
  userId: 'WW20250914',
  addressLine1: 'House No. XX, XYZ Road,',
  addressLine2: 'Kolkata, West Bengal - 700091',
  city: 'Kolkata',
  nearestDustbin: 'Salt Lake Sector 3, near IB Stadium',
  lastWasteDropped: '13 Sept 2025, 7:42 PM',
  segregationScore: '82%',
  penalty: '₹ 20 (for incorrect segregation on 2 Sept)',
  creditPoints: 120,
};

const ProfilePage = () => {
  return (
    <div className="profile-container">
      {/* Header for Profile Page */}
      <div className="profile-header">
        <h2 className="app-name">{profileData.appName} Profile</h2>
        <div className="settings-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M19.14 12.94c.04-.3.06-.61.06-.94s-.02-.64-.07-.94l2.03-1.58a.5.5 0 0 0 .12-.61l-1.92-3.32a.5.5 0 0 0-.58-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.5.5 0 0 0-.5-.44H9.17a.5.5 0 0 0-.5.44l-.36 2.54c-.59.24-1.13.56-1.62.94l-2.39-.96a.5.5 0 0 0-.58.22L2.2 8.81a.5.5 0 0 0 .12.61l2.03 1.58c-.05.3-.07.64-.07.94s.02.64.07.94l-2.03 1.58a.5.5 0 0 0-.12.61l1.92 3.32a.5.5 0 0 0 .58.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54a.5.5 0 0 0 .5.44h3.67a.5.5 0 0 0 .5-.44l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96a.5.5 0 0 0 .58-.22l1.92-3.32a.5.5 0 0 0-.12-.61l-2.04-1.58zM12 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7z" fill="#333"/></svg>
        </div>
      </div>

      {/* User Info Card */}
      <div className="user-info-card">
        <h3>{profileData.name}</h3>
        <p>{profileData.userId}</p>
        <p>{profileData.addressLine1}</p>
        <p>{profileData.addressLine2}</p>
        <p>{profileData.city}</p>
        <p><strong>Nearest Dustbin</strong><br/>{profileData.nearestDustbin}</p>
      </div>

      {/* Profile Stats */}
      <div className="profile-stats">
        <div className="stat-item">
          <span>Last Waste Dropped</span>
          <strong>{profileData.lastWasteDropped}</strong>
        </div>
        <div className="stat-item">
          <span>Segregation Score</span>
          <strong>{profileData.segregationScore}</strong>
        </div>
        <div className="stat-item">
          <span>Penalty</span>
          <strong>{profileData.penalty}</strong>
        </div>
        <div className="stat-item credit-points-row">
          <span>Total Credit Points</span>
          <div className="credit-points-value">
            <strong>{profileData.creditPoints}</strong>
            <button className="redeem-button small">Redeem</button>
          </div>
        </div>
      </div>

      {/* Profile Actions */}
      <div className="profile-actions">
        <button className="action-button">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="#333" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21.75S4.5 15.75 4.5 10.5a7.5 7.5 0 1 1 15 0c0 5.25-7.5 11.25-7.5 11.25z"/><circle cx="12" cy="10.5" r="2.5"/></svg>
          Find Nearest Dustbin
        </button>
        <button className="action-button">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="#333" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="21 12 17 12 14 22 10 2 7 12 3 12"/></svg>
          My Reports
        </button>
      </div>
    </div>
  );
};

export default ProfilePage;