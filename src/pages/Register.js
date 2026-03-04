import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Register.css';

const Register = () => {
  const [step, setStep] = useState(1);
  const navigate = useNavigate();

  const nextStep = () => {
    if (step < 4) {
      setStep(step + 1);
      window.scrollTo(0, 0);
    }
  };

  const prevStep = () => {
    if (step > 1) {
      setStep(step - 1);
      window.scrollTo(0, 0);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // After registration, go to login
    alert('Registration successful! Please login.');
    navigate('/');
  };

  return (
    <div className="register-page">
      <div className="register-container">
        <div className="register-header">
          <i className="fas fa-hand-holding-usd"></i>
          <h1>Member Registration</h1>
          <p>Join SACCO today</p>
        </div>

        {/* Progress Steps */}
        <div className="registration-steps">
          <div className={`step-indicator ${step >= 1 ? 'active' : ''}`}>
            <span className="step-number">1</span>
            <span className="step-name">Personal</span>
          </div>
          <div className={`step-line ${step >= 2 ? 'active' : ''}`}></div>
          
          <div className={`step-indicator ${step >= 2 ? 'active' : ''}`}>
            <span className="step-number">2</span>
            <span className="step-name">Address</span>
          </div>
          <div className={`step-line ${step >= 3 ? 'active' : ''}`}></div>
          
          <div className={`step-indicator ${step >= 3 ? 'active' : ''}`}>
            <span className="step-number">3</span>
            <span className="step-name">Documents</span>
          </div>
          <div className={`step-line ${step >= 4 ? 'active' : ''}`}></div>
          
          <div className={`step-indicator ${step >= 4 ? 'active' : ''}`}>
            <span className="step-number">4</span>
            <span className="step-name">Employment</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="register-form">
          {/* Step 1: Personal Information */}
          {step === 1 && (
            <div className="form-step">
              <h2 className="step-title">Personal Information</h2>
              
              <div className="form-group">
                <label>ID Number <span className="required">*</span></label>
                <input type="text" placeholder="Enter your ID" />
              </div>

              <div className="form-group">
                <label>Full Name <span className="required">*</span></label>
                <input type="text" placeholder="Enter your full name" />
              </div>

              <div className="form-row">
                <div className="form-group half">
                  <label>Email</label>
                  <input type="email" placeholder="you@example.com" />
                </div>
                <div className="form-group half">
                  <label>Phone</label>
                  <input type="tel" placeholder="0712 345 678" />
                </div>
              </div>

              <div className="form-group">
                <label>Date of Birth</label>
                <input type="date" />
              </div>
            </div>
          )}

          {/* Step 2: Address & Next of Kin */}
          {step === 2 && (
            <div className="form-step">
              <h2 className="step-title">Address & Next of Kin</h2>
              
              <div className="form-group">
                <label>Physical Address</label>
                <input type="text" placeholder="Enter physical address" />
              </div>

              <div className="form-row">
                <div className="form-group half">
                  <label>Postal Address</label>
                  <input type="text" placeholder="Postal address" />
                </div>
                <div className="form-group half">
                  <label>County</label>
                  <select>
                    <option>Select county</option>
                    <option>Nairobi</option>
                    <option>Mombasa</option>
                    <option>Kisumu</option>
                    <option>Nakuru</option>
                    <option>Kiambu</option>
                  </select>
                </div>
              </div>

              <h3 className="subsection-title">Next of Kin</h3>
              
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" placeholder="Next of kin name" />
              </div>

              <div className="form-row">
                <div className="form-group half">
                  <label>Phone Number</label>
                  <input type="tel" placeholder="Phone number" />
                </div>
                <div className="form-group half">
                  <label>Relationship</label>
                  <input type="text" placeholder="e.g., Spouse" />
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Document Uploads */}
          {step === 3 && (
            <div className="form-step">
              <h2 className="step-title">Document Uploads</h2>
              
              <div className="upload-item">
                <label>National ID (Front)</label>
                <div className="file-upload">
                  <input type="file" id="idFront" />
                  <label htmlFor="idFront" className="file-label">
                    <i className="fas fa-cloud-upload-alt"></i> Choose File
                  </label>
                </div>
              </div>

              <div className="upload-item">
                <label>National ID (Back)</label>
                <div className="file-upload">
                  <input type="file" id="idBack" />
                  <label htmlFor="idBack" className="file-label">
                    <i className="fas fa-cloud-upload-alt"></i> Choose File
                  </label>
                </div>
              </div>

              <div className="upload-item">
                <label>Passport Photo</label>
                <div className="file-upload">
                  <input type="file" id="passport" />
                  <label htmlFor="passport" className="file-label">
                    <i className="fas fa-cloud-upload-alt"></i> Choose File
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Employment */}
          {step === 4 && (
            <div className="form-step">
              <h2 className="step-title">Employment Information</h2>
              
              <div className="form-group">
                <label>Employer/Business Name</label>
                <input type="text" placeholder="Where do you work?" />
              </div>

              <div className="form-group">
                <label>Employment Type</label>
                <select>
                  <option>Select type</option>
                  <option>Permanent</option>
                  <option>Contract</option>
                  <option>Self Employed</option>
                  <option>Business Owner</option>
                </select>
              </div>

              <div className="form-group">
                <label>Monthly Income</label>
                <input type="text" placeholder="Monthly income" />
              </div>

              <div className="terms-section">
                <label className="checkbox-label">
                  <input type="checkbox" required />
                  <span>I confirm that all information provided is correct</span>
                </label>
                <label className="checkbox-label">
                  <input type="checkbox" required />
                  <span>I agree to the Terms and Conditions</span>
                </label>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="form-navigation">
            {step > 1 && (
              <button type="button" className="btn-prev" onClick={prevStep}>
                <i className="fas fa-arrow-left"></i> Previous
              </button>
            )}
            
            {step < 4 ? (
              <button type="button" className="btn-next" onClick={nextStep}>
                Next <i className="fas fa-arrow-right"></i>
              </button>
            ) : (
              <button type="submit" className="btn-submit">
                Complete Registration <i className="fas fa-check"></i>
              </button>
            )}
          </div>

          <div className="login-link">
            Already have an account? <Link to="/">Sign In</Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;