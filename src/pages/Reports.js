import React from 'react';
import AdminSidebar from '../components/AdminSidebar';
import './Reports.css';

const Reports = () => {
  return (
    <div className="app-container">
      <AdminSidebar />
      
      <main className="main-content">
        <header className="page-header">
          <h1>Reports</h1>
        </header>

        {/* Member Reports Section */}
        <div className="reports-section">
          <h2 className="section-title">Member Reports</h2>
          <div className="reports-list">
            <div className="report-item">
              <span>Member List</span>
              <button className="download-btn">
                <i className="fas fa-download"></i>
                Download
              </button>
            </div>
            <div className="report-item">
              <span>New Registrations</span>
              <button className="download-btn">
                <i className="fas fa-download"></i>
                Download
              </button>
            </div>
            <div className="report-item">
              <span>Active vs Inactive Members</span>
              <button className="download-btn">
                <i className="fas fa-download"></i>
                Download
              </button>
            </div>
          </div>
        </div>

        {/* Financial Reports Section */}
        <div className="reports-section">
          <h2 className="section-title">Financial Reports</h2>
          <div className="reports-list">
            <div className="report-item">
              <span>Savings Summary</span>
              <button className="download-btn">
                <i className="fas fa-download"></i>
                Download
              </button>
            </div>
            <div className="report-item">
              <span>Loan Summary</span>
              <button className="download-btn">
                <i className="fas fa-download"></i>
                Download
              </button>
            </div>
            <div className="report-item">
              <span>Transaction History</span>
              <button className="download-btn">
                <i className="fas fa-download"></i>
                Download
              </button>
            </div>
            <div className="report-item">
              <span>Income Statement</span>
              <button className="download-btn">
                <i className="fas fa-download"></i>
                Download
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Reports;