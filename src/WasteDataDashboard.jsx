import React, { useState, useEffect } from 'react';

const WasteDataDashboard = () => {
  // State to store the waste data we fetch from the server
  const [wasteData, setWasteData] = useState(null);
  // State to handle the initial loading message
  const [isLoading, setIsLoading] = useState(true);
  // State to store any potential errors
  const [error, setError] = useState(null);

  // useEffect is a React hook that runs code at specific times,
  // like when the component first loads.
  useEffect(() => {
    // We define a function to fetch the data
    const fetchData = async () => {
      try {
        const response = await fetch('http://localhost:3001/api/waste-data');
        if (!response.ok) {
          throw new Error('Data could not be fetched!');
        }
        const data = await response.json();
        setWasteData(data); // Store the fetched data in our state
        setError(null);
      } catch (err) {
        setError(err.message); // Store any errors
      } finally {
        setIsLoading(false); // Set loading to false once we're done
      }
    };

    // 1. Fetch data immediately when the component loads
    fetchData();

    // 2. Then, set up an interval to fetch data every 10 seconds (10000 ms)
    const intervalId = setInterval(fetchData, 10000);

    // 3. This is a cleanup function. React runs this when the component
    //    is removed from the screen to prevent memory leaks.
    return () => clearInterval(intervalId);

  }, []); // The empty array [] means this effect runs only once when the component first mounts.

  // --- Render Logic ---

  if (isLoading) {
    return <div className="dashboard-card"><h2>Loading Live Data...</h2></div>;
  }

  if (error) {
    return <div className="dashboard-card"><h2 style={{ color: 'red' }}>Error: {error}</h2></div>;
  }

  if (!wasteData) {
    return <div className="dashboard-card"><h2>No data found.</h2></div>;
  }
  
  // If we have data, display it!
  return (
    <div className="dashboard-card" style={{ border: '2px solid green', padding: '16px', borderRadius: '8px', margin: '16px 0' }}>
      <h2>Live Waste Levels</h2>
      <p><strong>Device ID:</strong> {wasteData.deviceId}</p>
      <div style={{ display: 'flex', justifyContent: 'space-around', margin: '16px 0' }}>
        <div>
          <h3>Wet Waste</h3>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#007bff' }}>{wasteData.wet_waste_kg.toFixed(2)} kg</p>
        </div>
        <div>
          <h3>Dry Waste</h3>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#28a745' }}>{wasteData.dry_waste_kg.toFixed(2)} kg</p>
        </div>
      </div>
      <p style={{ fontSize: '12px', color: '#6c757d' }}>
        Last updated: {new Date(wasteData.timestamp).toLocaleString()}
      </p>
    </div>
  );
};

export default WasteDataDashboard;