import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

// Components
import AppNavbar from './components/layout/Navbar';
import Home from './components/home/Home';
import AuthPage from './components/auth/AuthPage';
import UserDashboard from './components/dashboard/UserDashboard';
import NGODashboard from './components/dashboard/NGODashboard';

function App() {
  return (
    <Router>
      <div className="App">
        <AppNavbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/user-dashboard" element={<UserDashboard />} />
          <Route path="/ngo-dashboard" element={<NGODashboard />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
