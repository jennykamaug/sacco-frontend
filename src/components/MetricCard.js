import React from 'react';

const MetricCard = ({ icon, label, value }) => {
  return (
    <div className="metric-card">
      <div className="metric-label">
        <i className={`fas ${icon}`}></i> {label}
      </div>
      <div className="metric-value">{value}</div>
    </div>
  );
};

export default MetricCard;