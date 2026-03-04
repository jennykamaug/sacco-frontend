import React, { useState } from 'react';
import AdminSidebar from '../components/AdminSidebar';
import './UserManagement.css';

const UserManagement = () => {
  const [selectedFeedback, setSelectedFeedback] = useState(null);
  const [filter, setFilter] = useState('all');

  return (
    <div className="app-container">
      <AdminSidebar />
      
      <main className="main-content">
        <header className="page-header">
          <h1>Member Feedback</h1>
        </header>

        {/* Filter Tabs */}
        <div className="feedback-filters">
          <button 
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button 
            className={`filter-btn ${filter === 'complaint' ? 'active' : ''}`}
            onClick={() => setFilter('complaint')}
          >
            <i className="fas fa-exclamation-triangle"></i>
            Complaints
          </button>
          <button 
            className={`filter-btn ${filter === 'inquiry' ? 'active' : ''}`}
            onClick={() => setFilter('inquiry')}
          >
            <i className="fas fa-question-circle"></i>
            Inquiries
          </button>
          <button 
            className={`filter-btn ${filter === 'suggestion' ? 'active' : ''}`}
            onClick={() => setFilter('suggestion')}
          >
            <i className="fas fa-lightbulb"></i>
            Suggestions
          </button>
        </div>

        {/* Feedback List and Reply Section */}
        <div className="feedback-admin-container">
          {/* Feedback List */}
          <div className="feedback-list-section">
            <h3 className="section-subtitle">Recent Feedback</h3>
            <div className="feedback-items">
              {/* Feedback items will be populated by backend */}
            </div>
          </div>

          {/* Reply Section */}
          <div className="reply-section">
            <h3 className="section-subtitle">Reply to Member</h3>
            
            {selectedFeedback ? (
              <div className="reply-form">
                <div className="selected-feedback-info">
                  <span className="member-name">Selected feedback</span>
                  <span className="feedback-category"></span>
                </div>
                
                <textarea 
                  placeholder="Type your reply here..."
                  rows="6"
                ></textarea>
                
                <button className="send-reply-btn">
                  <i className="fas fa-paper-plane"></i>
                  Send Reply
                </button>
              </div>
            ) : (
              <div className="no-selection">
                <p>Select a feedback item to reply</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default UserManagement;