import React from 'react';


const WasteDataDashboard = ({ data }) => {
  // If there's no data yet
  if (!data) {
    return <div className="wastewise-card"><h2>Loading Live Waste Levels...</h2></div>;
  }

  
  return (
    <div className="wastewise-card">
      <h2 className="card-title">Live Waste Levels</h2>
      <div className="waste-details-row">
        <span className="waste-type">Wet Waste</span>
        <div className="waste-amount-container">
          <span className="waste-amount">{data.wet_waste_kg.toFixed(2)} kg</span>
        </div>
      </div>
      <div className="waste-details-row">
        <span className="waste-type">Dry Waste</span>
        <div className="waste-amount-container">
          <span className="waste-amount">{data.dry_waste_kg.toFixed(2)} kg</span>
        </div>
      </div>
       <p style={{ fontSize: '12px', color: '#6c757d', textAlign: 'right', marginTop: '10px' }}>
        Last updated: {new Date(data.timestamp).toLocaleString()}
      </p>
    </div>
  );
};

export default WasteDataDashboard;