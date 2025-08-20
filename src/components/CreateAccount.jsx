import React from 'react';
import { Link } from 'react-router-dom';

const CreateAccount = () => {
  return (
    <div className="app-container">
      <h1>Create your PopX account</h1>
      <form>
        <div className="form-group">
          <label htmlFor="fullName" className="form-label">Full Name*</label>
          <input type="text" id="fullName" className="form-control" placeholder="Marry Doe" />
        </div>
        <div className="form-group">
          <label htmlFor="phoneNumber" className="form-label">Phone number*</label>
          <input type="tel" id="phoneNumber" className="form-control" placeholder="9876543210" />
        </div>
        <div className="form-group">
          <label htmlFor="email" className="form-label">Email address*</label>
          <input type="email" id="email" className="form-control" placeholder="marry@gmail.com" />
        </div>
        <div className="form-group">
          <label htmlFor="password" className="form-label">Password*</label>
          <input type="password" id="password" className="form-control" placeholder="Enter password" />
        </div>
        <div className="form-group">
          <label htmlFor="companyName" className="form-label">Company name</label>
          <input type="text" id="companyName" className="form-control" placeholder="ABC Inc." />
        </div>
        <div className="radio-group">
          <p>Are you an Agency?*</p>
          <label>
            <input type="radio" name="agency" value="yes" defaultChecked/> Yes
          </label>
          <label>
            <input type="radio" name="agency" value="no" /> No
          </label>
        </div>
        <Link to="/profile" className="btn btn-primary" style={{ marginTop: '30px' }}>Create Account</Link>
      </form>
    </div>
  );
};

export default CreateAccount;