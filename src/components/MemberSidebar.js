import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Sidebar.css';

const MemberSidebar = () => {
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
        <Link to="/member-dashboard" className={`nav-item ${isActive('/member-dashboard')}`}>
          <i className="fas fa-columns"></i> Dashboard
        </Link>
        <Link to="/service-requests" className={`nav-item ${isActive('/service-requests')}`}>
          <i className="fas fa-tasks"></i> Service Requests
        </Link>
        <Link to="/my-documents" className={`nav-item ${isActive('/my-documents')}`}>
          <i className="fas fa-file-alt"></i> My Documents
        </Link>
        <Link to="/feedback" className={`nav-item ${isActive('/feedback')}`}>
          <i className="fas fa-comment"></i> Feedback
        </Link>
        <div className="divider-nav"></div>
        <Link to="/" className="nav-item">
          <i className="fas fa-sign-out-alt"></i> Logout
        </Link>
      </nav>
    </aside>
  );
};

export default MemberSidebar;