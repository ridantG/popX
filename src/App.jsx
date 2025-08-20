import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Welcome from './components/Welcome';
import CreateAccount from './components/CreateAccount';
import Login from './components/Login';
import AccountSettings from './components/AccountSettings';

function App() {
  return (
    <Router>
      {/* This wrapper creates the mobile app frame */}
      <div className="mobile-wrapper">
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/register" element={<CreateAccount />} />
          <Route path="/login" element={<Login />} />
          <Route path="/profile" element={<AccountSettings />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;