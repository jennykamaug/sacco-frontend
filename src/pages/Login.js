import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Login.css';

const Login = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState('member');

  const handleLogin = (e) => {
    e.preventDefault();
    // Just navigation - no data
    if (role === 'member') {
      navigate('/member-dashboard');
    } else {
      navigate('/admin-dashboard');
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-header">
          <i className="fas fa-hand-holding-usd"></i>
          <h1>SACCO</h1>
          <p>Sign in to your account</p>
        </div>
        
        <form onSubmit={handleLogin}>
          <div className="role-selector">
            <label className="role-option">
              <input 
                type="radio" 
                name="role" 
                value="member" 
                checked={role === 'member'}
                onChange={(e) => setRole(e.target.value)}
              /> Member
            </label>
            <label className="role-option">
              <input 
                type="radio" 
                name="role" 
                value="admin"
                checked={role === 'admin'}
                onChange={(e) => setRole(e.target.value)}
              /> Admin
            </label>
          </div>
          
          <div className="form-group">
            <label>Member/Employee ID</label>
            <input type="text" placeholder="Enter your ID" />
          </div>
          
          <div className="form-group">
            <label>Password</label>
            <input type="password" placeholder="••••••••" />
          </div>
          
          <button type="submit" className="login-btn">
            <i className="fas fa-sign-in-alt"></i> Sign In
          </button>

          <div className="register-link">
            <p>Don't have an account? <Link to="/register">Register</Link></p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;