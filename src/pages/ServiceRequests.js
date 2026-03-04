import React, { useState } from 'react';
import MemberSidebar from '../components/MemberSidebar';
import './ServiceRequests.css';

const ServiceRequests = () => {
  const [activeTab, setActiveTab] = useState('new-request');
  const [requestType, setRequestType] = useState('loan');

  const requestTypes = [
    { id: 'loan', name: 'Loan Application', icon: 'fa-hand-holding-usd' },
    { id: 'statement', name: 'Statement Request', icon: 'fa-file-invoice' },
    { id: 'atm', name: 'ATM Card Replacement', icon: 'fa-credit-card' }
  ];

  return (
    <div className="app-container">
      <MemberSidebar />
      
      <main className="main-content">
        <header className="page-header">
          <h1>Service Requests</h1>
        </header>

        {/* Request Type Tabs */}
        <div className="request-tabs">
          <button 
            className={`tab-btn ${activeTab === 'new-request' ? 'active' : ''}`}
            onClick={() => setActiveTab('new-request')}
          >
            <i className="fas fa-plus-circle"></i>
            New Request
          </button>
          <button 
            className={`tab-btn ${activeTab === 'my-requests' ? 'active' : ''}`}
            onClick={() => setActiveTab('my-requests')}
          >
            <i className="fas fa-history"></i>
            My Requests
          </button>
        </div>

        {/* New Request Tab */}
        {activeTab === 'new-request' && (
          <div className="new-request-section">
            <h3 className="section-subtitle">Select Request Type</h3>
            
            {/* Request Type Cards */}
            <div className="type-grid">
              {requestTypes.map(type => (
                <button
                  key={type.id}
                  className={`type-card ${requestType === type.id ? 'selected' : ''}`}
                  onClick={() => setRequestType(type.id)}
                >
                  <i className={`fas ${type.icon}`}></i>
                  <span>{type.name}</span>
                </button>
              ))}
            </div>

            {/* Loan Application Form */}
            {requestType === 'loan' && (
              <div className="loan-application-form">
                <h3 className="section-subtitle">Loan Application</h3>
                
                <div className="loan-form">
                  {/* Plan Selection Area - Will be populated by backend */}
                  <div className="plans-container">
                    {/* Loan plans will be loaded from backend */}
                  </div>

                  {/* Application Form */}
                  <div className="form-row">
                    <div className="form-group">
                      <label>Loan Amount</label>
                      <input type="text" placeholder="Enter amount" />
                    </div>
                    <div className="form-group">
                      <label>Repayment Period</label>
                      <select>
                        <option>Select period</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Purpose of Loan</label>
                    <textarea placeholder="Explain purpose" rows="3"></textarea>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Guarantor 1</label>
                      <input type="text" placeholder="Member ID" />
                    </div>
                    <div className="form-group">
                      <label>Guarantor 2</label>
                      <input type="text" placeholder="Member ID" />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Supporting Documents</label>
                    <div className="file-upload-area">
                      <input type="file" id="docs" />
                      <label htmlFor="docs" className="file-upload-label">
                        <i className="fas fa-cloud-upload-alt"></i>
                        Upload files
                      </label>
                    </div>
                  </div>

                  <div className="loan-summary">
                    <h4>Loan Summary</h4>
                    <div className="summary-item">
                      <span>Processing Fee:</span>
                      <span className="fee-amount"></span>
                    </div>
                  </div>

                  <div className="terms-agreement">
                    <label className="checkbox-label">
                      <input type="checkbox" />
                      <span>I confirm information is correct</span>
                    </label>
                  </div>

                  <button type="button" className="submit-request-btn">
                    <i className="fas fa-paper-plane"></i>
                    Submit Application
                  </button>
                </div>
              </div>
            )}

            {/* Statement Request Form */}
            {requestType === 'statement' && (
              <div className="other-request-form">
                <h3 className="section-subtitle">Statement Request</h3>
                <div className="simple-form">
                  <div className="form-group">
                    <label>Statement Period</label>
                    <select>
                      <option>Select period</option>
                    </select>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>From Date</label>
                      <input type="date" />
                    </div>
                    <div className="form-group">
                      <label>To Date</label>
                      <input type="date" />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Delivery Method</label>
                    <div className="radio-group">
                      <label><input type="radio" name="delivery" /> Email</label>
                      <label><input type="radio" name="delivery" /> Branch</label>
                    </div>
                  </div>
                  <button type="button" className="submit-request-btn">
                    Request Statement
                  </button>
                </div>
              </div>
            )}

            {/* ATM Replacement Form */}
            {requestType === 'atm' && (
              <div className="other-request-form">
                <h3 className="section-subtitle">ATM Card Replacement</h3>
                <div className="simple-form">
                  <div className="form-group">
                    <label>Reason for Replacement</label>
                    <select>
                      <option>Select reason</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Police Abstract (if lost/stolen)</label>
                    <div className="file-upload-area">
                      <input type="file" id="police" />
                      <label htmlFor="police" className="file-upload-label">
                        <i className="fas fa-cloud-upload-alt"></i>
                        Upload document
                      </label>
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Pickup Branch</label>
                    <select>
                      <option>Select branch</option>
                    </select>
                  </div>
                  <div className="fee-notice">
                    <i className="fas fa-info-circle"></i>
                    Replacement fee will be applied
                  </div>
                  <button type="button" className="submit-request-btn">
                    Request Replacement
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* My Requests Tab - Empty */}
        {activeTab === 'my-requests' && (
          <div className="my-requests-section">
            <h3 className="section-subtitle">My Requests</h3>
            
            <div className="requests-list">
              {/* Requests will be populated by backend */}
              <p className="empty-state">No requests to display</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default ServiceRequests;