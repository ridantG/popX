import React from 'react';
import { Link } from 'react-router-dom';

const Login = () => {
  return (
    <div className="app-container">
      <h1>Signin to your PopX account</h1>
      <p className="subtitle">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
      <form>
        <div className="form-group">
          <label htmlFor="email" className="form-label">Email Address</label>
          <input type="email" id="email" className="form-control" placeholder="Enter email address" />
        </div>
        <div className="form-group">
          <label htmlFor="password" className="form-label">Password</label>
          <input type="password" id="password" className="form-control" placeholder="Enter password" />
        </div>
        <Link to="/profile" className="btn btn-primary" style={{ backgroundColor: '#CBCBCB' }}>Login</Link>
      </form>
    </div>
  );
};

export default Login;