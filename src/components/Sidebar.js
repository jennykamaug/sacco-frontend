import React from 'react';
import { Link } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = ({ children, managerName }) => {
  return (
    <aside className="sidebar">
      <div className="logo-area">
        <i className="fas fa-hand-holding-usd"></i>
        <span>SACCO</span>
      </div>
      
      <nav className="nav-links">
        {children}
      </nav>

      {managerName && (
        <div className="manager-tag">
          <i className="fas fa-user-circle"></i>
          <span>{managerName} · Manager</span>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;