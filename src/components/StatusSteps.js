import React from 'react';

const StatusSteps = () => {
  return (
    <div className="status-steps">
      <div className="step active">
        <span className="step-dot">✓</span>
        <span className="step-label">Submitted</span>
      </div>
      <div className="step-bar"></div>
      <div className="step">
        <span className="step-dot">2</span>
        <span className="step-label">In Review</span>
      </div>
      <div className="step-bar"></div>
      <div className="step">
        <span className="step-dot">3</span>
        <span className="step-label">Manager Approval</span>
      </div>
      <div className="step-bar"></div>
      <div className="step">
        <span className="step-dot">4</span>
        <span className="step-label">Completed</span>
      </div>
    </div>
  );
};

export default StatusSteps;