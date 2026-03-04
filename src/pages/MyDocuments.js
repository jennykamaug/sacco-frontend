import React, { useState } from 'react';
import MemberSidebar from '../components/MemberSidebar';
import './MyDocuments.css';

const MyDocuments = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [showUploadModal, setShowUploadModal] = useState(false);

  const categories = [
    { id: 'all', name: 'All Documents', icon: 'fa-folder' },
    { id: 'personal', name: 'Personal', icon: 'fa-id-card' },
    { id: 'proof', name: 'Proof Documents', icon: 'fa-file-signature' },
    { id: 'employment', name: 'Employment', icon: 'fa-briefcase' },
    { id: 'loan', name: 'Loan Documents', icon: 'fa-hand-holding-usd' },
    { id: 'statements', name: 'Statements', icon: 'fa-file-invoice' }
  ];

  return (
    <div className="app-container">
      <MemberSidebar />
      
      <main className="main-content">
        <header className="page-header">
          <div className="header-title">
            <h1>My Documents</h1>
            <button 
              className="upload-doc-btn"
              onClick={() => setShowUploadModal(true)}
            >
              <i className="fas fa-cloud-upload-alt"></i>
              Upload New Document
            </button>
          </div>
        </header>

        {/* Categories */}
        <div className="document-categories">
          {categories.map(cat => (
            <button
              key={cat.id}
              className={`category-btn ${activeCategory === cat.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              <i className={`fas ${cat.icon}`}></i>
                  <span>{cat.name}</span>
            </button>
          ))}
        </div>

        {/* Search and Filter */}
        <div className="documents-toolbar">
          <div className="search-box">
            <i className="fas fa-search"></i>
            <input 
              type="text" 
              placeholder="Search documents..." 
            />
          </div>
          <select className="sort-select">
            <option>Sort by Date</option>
            <option>Sort by Name</option>
            <option>Sort by Size</option>
            <option>Sort by Status</option>
          </select>
        </div>

        {/* Documents List - Empty Container */}
        <div className="documents-list">
          {/* Documents will be populated by backend */}
        </div>

        {/* Upload Modal */}
        {showUploadModal && (
          <div className="modal-overlay" onClick={() => setShowUploadModal(false)}>
            <div className="upload-modal" onClick={e => e.stopPropagation()}>
              <div className="modal-header">
                <h3>Upload New Document</h3>
                <button 
                  className="close-btn"
                  onClick={() => setShowUploadModal(false)}
                >
                  <i className="fas fa-times"></i>
                </button>
              </div>

              <form className="upload-form">
                <div className="form-group">
                  <label>Document Type</label>
                  <select>
                    <option>Select document type</option>
                    <option>National ID Front</option>
                    <option>National ID Back</option>
                    <option>Passport Photo</option>
                    <option>Proof of Residence</option>
                    <option>KRA PIN</option>
                    <option>Bank Statement</option>
                    <option>Pay Slip</option>
                    <option>Employment Letter</option>
                    <option>Business Registration</option>
                    <option>Loan Application</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Description (Optional)</label>
                  <input type="text" placeholder="Brief description" />
                </div>

                <div className="form-group">
                  <label>Choose File</label>
                  <div className="file-upload-area">
                    <input type="file" id="docUpload" />
                    <label htmlFor="docUpload" className="file-upload-label">
                      <i className="fas fa-cloud-upload-alt"></i>
                      Click to browse or drag and drop
                    </label>
                  </div>
                  <small className="file-hint">
                    Accepted formats: PDF, JPG, PNG (Max size: 5MB)
                  </small>
                </div>

                <div className="modal-actions">
                  <button 
                    type="button" 
                    className="cancel-btn"
                    onClick={() => setShowUploadModal(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="upload-submit-btn">
                    <i className="fas fa-upload"></i>
                    Upload Document
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default MyDocuments;