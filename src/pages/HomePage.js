import { useState } from "react";
import logo from "../images/logo.svg";
import "../styles/Home.css";
import Swiper from "./Swiper";
import Modal from "./Modal";
import { Stepper } from "react-form-stepper";
import "../styles/Popup.css";
import "../styles/Verification.css";
import { FaCamera, FaUpload } from 'react-icons/fa'
import "../styles/Authentication.css";
import "../styles/Upload.css";

const HomePage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);
  const [useBiometrics, setUseBiometrics] = useState(true);

  const [activeStep, setActiveStep] = useState(0);
  const [fullName, setFullName] = useState("");
  const [emailId, setEmailId] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const documentFields = [
    "Emirates ID Front",
    "Emirates ID Back",
    "Address Proof",
    "Passport",
    "Income Proof",
    "Signature"
  ];
  const handleNext = (e) => {
    e.preventDefault();
    setActiveStep((prev) => prev + 1);
  };

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
  };

  return (
    <>
      <div className="header">
        <img src={logo} alt="logo-inverse" />
        <a
          className="contact-us-button"
          href="https://www.uab.ae/en/Contact-Us"
          target="blank"
        >
          Contact Us{" "}
        </a>
      </div>
      {/*swiper*/}
      <Swiper />

      {/* heroSection */}
      <div>
        <h1 className="heroSection-heading">
          Welcome <br /> To Your Digital <br /> Account Journey{" "}
        </h1>
        <button className="heroSection-button" onClick={openModal}>
          Create New Account
        </button>
        <Modal isOpen={isModalOpen} onClose={closeModal}>
          <Stepper
            steps={[
              { label: "Basic Details" },
              { label: "Verification" },
              { label: "Authentication" },
              { label: "Upload Document" },
            ]}
            activeStep={activeStep}
          />
          {activeStep === 0 && (
            <form onSubmit={handleNext}>
              <div className="popup-bg">
                <div className="input-group">
                  <label htmlFor="fullName">Full Name</label>
                  <input
                    type="text"
                    id="fullName"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g., RAHUL KUMAR SINGH"
                    required
                  />
                </div>
                <div className="input-group">
                  <label htmlFor="emailId">Email ID</label>
                  <input
                    type="email"
                    id="emailId"
                    value={emailId}
                    onChange={(e) => setEmailId(e.target.value)}
                    placeholder="e.g., rahulkumar@gmail.com"
                    required
                  />
                </div>
                <div className="input-group">
                  <label htmlFor="mobileNumber">Mobile Number</label>
                  <input
                    type="tel"
                    id="mobileNumber"
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    placeholder="e.g., 520912748"
                    required
                  />
                </div>
                <div className="checkbox-group">
                  <input type="checkbox" id="validationAuth" required />
                  <label htmlFor="validationAuth">
                    I authorize the United Arab Bank to validate my Mobile
                    Number and Email ID for authentication and security
                    purposes.
                  </label>
                </div>
                <div>
                  <button className="submit-btn" type="submit">
                    Send OTP
                  </button>
                </div>
              </div>
            </form>
          )}
          {activeStep === 1 && (
            <div>
              <div className="popup-overlay">
                <div className="popup-content verification-popup">
                  <h2 className="popup-title">
                    Verification and Authentication
                  </h2>
                  <form onSubmit={handleNext}>
                    <div className="popup-form">
                      <div className="otp-section">
                        <label className="otp-label">
                          <span className="otp-title">OTP verification</span>
                          <span className="change-link" onClick={handleBack}>
                            Change Mobile/Email
                          </span>
                        </label>
                        <div className="input-group">
                          <label htmlFor="mobileOtp">
                            Enter OTP Sent to Mobile +971 - 520912748
                          </label>
                          <input
                            type="text"
                            id="mobileOtp"
                            placeholder="779187"
                          />
                        </div>
                        <div className="resend-timer">Resend OTP in 49 sec</div>
                      </div>

                      <div className="otp-section">
                        <div className="input-group">
                          <label htmlFor="emailOtp">
                            Enter OTP Sent to Email rahulkumar@gmail.com
                          </label>
                          <input
                            type="text"
                            id="emailOtp"
                            placeholder="211045"
                          />
                        </div>
                        <div className="resend-timer">Resend OTP in 49 sec</div>
                      </div>

                      <button className="submit-btn verify-btn">Verify</button>
                    </div>
                  </form>
                </div>
              </div>

              {/* Add Next/Submit button for further steps as needed */}
            </div>
          )}
          {activeStep ===2 && (
          <div className="popup-overlay">
      <div className="popup-content authentication-popup">
        {/* <h2 className="popup-title">Enable Biometric Authentication</h2> */}
        
        <div className="popup-form">
          <div className="biometric-choice">
            <p>Are You a UAE Resident ? </p>
            <div className="radio-group">
              <label>
                <input
                  type="radio"
                  name="biometric-option"
                  value="yes"
                  checked={useBiometrics === true}
                  onChange={() => setUseBiometrics(true)}
                />
                Yes
              </label>
              <label>
                <input
                  type="radio"
                  name="biometric-option"
                  value="no"
                  checked={useBiometrics === false}
                  onChange={() => setUseBiometrics(false)}
                />
                No
              </label>
            </div>
          </div>
          
          {useBiometrics && (
            <div className="biometric-options">
              <p> </p>
              <div className="options-group">
                <div className="option-item">
                  {/* <input type="checkbox" id="face-id"     /> */}
                  <label>
                <input
                  type="radio"
                  name="biometric-option"
                  value="yes"
                  checked={useBiometrics === true}
                  onChange={() => setUseBiometrics(true)}
                />
              Emirates Face Recognition (Reccommended)  
              </label>
                
                </div>
                <div className="option-item">
                   <label>
                   <input
                  type="radio"
                  name="biometric-option"
                  value="yes"
                  checked={useBiometrics === true}
                  onChange={() => setUseBiometrics(true)}
                />
               UAE Pass
              </label>
      
                </div>
              </div>
            </div>
          )}

          <button className="submit-btn" onClick={handleNext}> 
            {useBiometrics ? 'Save' : 'Continue'}
          </button>
        </div>
      </div>
    </div>
          )}
            {activeStep ===3 && (
          <div className="popup-overlay">
      <div className="popup-content upload-popup">
        <h2 className="popup-title">Upload Documents</h2>
     
        <div className="popup-form">
          <p className="upload-info">
            For any future reference or application tracking, Use Application No.: AO-202507110000639
          </p>
          <p className="upload-info">
            If any document is expired or due to expire within the next 30 days, kindly upload an updated document or reinitiate your application once the updated document is available.
          </p>
          <p className="upload-info">
            Upload documents in .pdf, .jpeg, or .png Formats. Also document size should less than 10mb.
          </p>

          <div className="upload-grid">
            {documentFields.map((field, index) => (
              <div key={index} className="upload-item">
                <span className="upload-label">{field} <span className="required-star">*</span></span>
                <div className="upload-icons">
                  <FaCamera className="upload-icon" />
                  <FaUpload className="upload-icon" />
                  <span>Camera Upload</span>
                </div>
              </div>
            ))}
          </div>

          <button className="submit-btn proceed-btn">Proceed</button>
        </div>
      </div>
    </div>
 
          )}
        </Modal>
      </div>
    </>
  );
};

export default HomePage;
