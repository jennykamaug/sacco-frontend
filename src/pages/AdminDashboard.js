import React from 'react';
import AdminSidebar from '../components/AdminSidebar';
import './AdminDashboard.css';

const AdminDashboard = () => {
  return (
    <div className="app-container">
      <AdminSidebar />
      
      <main className="main-content">
        <header className="page-header">
          <h1>SACCO Tracking System</h1>
        </header>

        {/* Admin Card */}
        <div className="admin-card">
          <h2 className="card-title">SACCO Overview</h2>
          
          {/* Admin Metrics - Empty containers */}
          <div className="admin-metrics">
            <div className="admin-metric">
              <span className="metric-label">Total Members</span>
              <span className="metric-value"></span>
            </div>
            <div className="admin-metric">
              <span className="metric-label">Pending Approvals</span>
              <span className="metric-value"></span>
            </div>
            <div className="admin-metric">
              <span className="metric-label">Completed Requests</span>
              <span className="metric-value"></span>
            </div>
            <div className="admin-metric">
              <span className="metric-label">Overdue</span>
              <span className="metric-value"></span>
            </div>
          </div>

          {/* Requests for Approval */}
          <h3 className="table-title">Requests for Approval</h3>
          
          {/* Approval Table - Empty structure */}
          <table className="approval-table">
            <thead>
              <tr>
                <th>Request ID</th>
                <th>Member Name</th>
                <th>Request Type</th>
                <th>Documents</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {/* Rows will be populated by backend */}
            </tbody>
          </table>

          {/* Manager Signature */}
          <div className="manager-signature">
            <i className="fas fa-user-tie"></i>
            <span className="manager-name"></span>
            <span className="manager-title">Manager</span>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;