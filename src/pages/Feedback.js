import React, { useState } from 'react';
import MemberSidebar from '../components/MemberSidebar';
import './Feedback.css';

const Feedback = () => {
  const [feedbackType, setFeedbackType] = useState('inquiry');
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
    e.target.reset();
  };

  return (
    <div className="app-container">
      <MemberSidebar />
      
      <main className="main-content">
        <header className="page-header">
          <h1>Feedback</h1>
        </header>

        {showSuccess && (
          <div className="success-message">
            <i className="fas fa-check-circle"></i>
            Feedback sent successfully!
          </div>
        )}

        <div className="feedback-container">
          {/* Category Selection */}
          <div className="category-section">
            <h3>Select Category</h3>
            <div className="category-options">
              <button
                type="button"
                className={`category-btn complaint ${feedbackType === 'complaint' ? 'selected' : ''}`}
                onClick={() => setFeedbackType('complaint')}
              >
                <i className="fas fa-exclamation-triangle"></i>
                Complaint
              </button>
              
              <button
                type="button"
                className={`category-btn inquiry ${feedbackType === 'inquiry' ? 'selected' : ''}`}
                onClick={() => setFeedbackType('inquiry')}
              >
                <i className="fas fa-question-circle"></i>
                Inquiry
              </button>
              
              <button
                type="button"
                className={`category-btn suggestion ${feedbackType === 'suggestion' ? 'selected' : ''}`}
                onClick={() => setFeedbackType('suggestion')}
              >
                <i className="fas fa-lightbulb"></i>
                Suggestion
              </button>
            </div>
          </div>

          {/* Feedback Form */}
          <div className="feedback-form-card">
            <form onSubmit={handleSubmit}>
              <textarea 
                placeholder="Type your message here..."
                rows="10"
                required
              ></textarea>

              <button type="submit" className="submit-btn">
                <i className="fas fa-paper-plane"></i>
                Send
              </button>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Feedback;