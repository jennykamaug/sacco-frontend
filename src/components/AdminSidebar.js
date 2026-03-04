import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Sidebar.css';

const AdminSidebar = () => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <aside className="sidebar">
      <div className="logo-area">
        <i className="fas fa-hand-holding-usd"></i>
        <span>SACCO</span>
      </div>
      
      <nav className="nav-links">
        <Link to="/admin-dashboard" className={`nav-item ${isActive('/admin-dashboard')}`}>
          <i className="fas fa-columns"></i> Dashboard
        </Link>
        <Link to="/manage-requests" className={`nav-item ${isActive('/manage-requests')}`}>
          <i className="fas fa-tasks"></i> Manage Requests
        </Link>
        <Link to="/reports" className={`nav-item ${isActive('/reports')}`}>
          <i className="fas fa-chart-pie"></i> Reports
        </Link>
        <Link to="/user-management" className={`nav-item ${isActive('/user-management')}`}>
          <i className="fas fa-users-cog"></i> User Management
        </Link>
        <div className="divider-nav"></div>
        <Link to="/" className="nav-item">
          <i className="fas fa-sign-out-alt"></i> Logout
        </Link>
      </nav>

      {/* Admin tag at bottom - changed from Susan Kariuki */}
      <div className="admin-tag">
        <i className="fas fa-user-shield"></i>
        <span>Admin</span>
      </div>
    </aside>
  );
};

export default AdminSidebar;