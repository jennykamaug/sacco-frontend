import React, { useState } from 'react';
import AdminSidebar from '../components/AdminSidebar';
import './ManageRequests.css';

const ManageRequests = () => {
  const [filter, setFilter] = useState('pending');

  return (
    <div className="app-container">
      <AdminSidebar />
      
      <main className="main-content">
        <header className="page-header">
          <h1>Manage Requests</h1>
        </header>

        {/* Filter Tabs */}
        <div className="request-filters">
          <button 
            className={`filter-btn ${filter === 'pending' ? 'active' : ''}`}
            onClick={() => setFilter('pending')}
          >
            Pending
          </button>
          <button 
            className={`filter-btn ${filter === 'in-review' ? 'active' : ''}`}
            onClick={() => setFilter('in-review')}
          >
            In Review
          </button>
          <button 
            className={`filter-btn ${filter === 'approved' ? 'active' : ''}`}
            onClick={() => setFilter('approved')}
          >
            Approved
          </button>
          <button 
            className={`filter-btn ${filter === 'rejected' ? 'active' : ''}`}
            onClick={() => setFilter('rejected')}
          >
            Rejected
          </button>
        </div>

        {/* Requests Table */}
        <div className="requests-table-container">
          <table className="requests-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Member</th>
                <th>Type</th>
                <th>Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {/* Requests will be populated by backend */}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default ManageRequests;