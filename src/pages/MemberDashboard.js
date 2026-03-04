import React from 'react';
import MemberSidebar from '../components/MemberSidebar';
import './MemberDashboard.css';

const MemberDashboard = () => {
  return (
    <div className="app-container">
      <MemberSidebar />
      
      <main className="main-content">
        <header className="page-header">
          <h1>SACCO Tracking System</h1>
        </header>

        {/* Metrics Grid - Empty containers */}
        <div className="metrics-grid">
          <div className="metric-card">
            <div className="metric-label">
              <i className="fas fa-piggy-bank"></i> Total Savings
            </div>
            <div className="metric-value"></div>
          </div>
          
          <div className="metric-card">
            <div className="metric-label">
              <i className="fas fa-hand-holding-heart"></i> Active Loan
            </div>
            <div className="metric-value"></div>
          </div>
          
          <div className="metric-card">
            <div className="metric-label">
              <i className="fas fa-clock"></i> Pending Requests
            </div>
            <div className="metric-value"></div>
          </div>
          
          <div className="metric-card">
            <div className="metric-label">
              <i className="fas fa-calendar-check"></i> Next Payment Due
            </div>
            <div className="metric-value"></div>
          </div>
        </div>

        {/* Upload Button */}
        <button className="upload-btn">
          <i className="fas fa-cloud-upload-alt"></i> Upload Documents
        </button>

        {/* Request Tracking Section */}
        <section className="tracking-section">
          <h2 className="section-title">Request Tracking</h2>

          {/* Status Steps */}
          <div className="status-steps">
            <div className="step">
              <span className="step-dot">1</span>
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

          {/* Request Cards Container - Empty */}
          <div className="requests-container">
            {/* Requests will be injected here by backend */}
          </div>
        </section>
      </main>
    </div>
  );
};

export default MemberDashboard;