import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import MemberDashboard from './pages/MemberDashboard';
import AdminDashboard from './pages/AdminDashboard';
import ServiceRequests from './pages/ServiceRequests';
import Feedback from './pages/Feedback';
import MyDocuments from './pages/MyDocuments';
import ManageRequests from './pages/ManageRequests';
import Reports from './pages/Reports';
import UserManagement from './pages/UserManagement';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/member-dashboard" element={<MemberDashboard />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/service-requests" element={<ServiceRequests />} />
        <Route path="/feedback" element={<Feedback />} />
        <Route path="/my-documents" element={<MyDocuments/>}/>
        <Route path="/manage-requests" element={<ManageRequests />} />
        
        <Route path="/reports" element={<Reports />} />
        <Route path="/user-management" element={<UserManagement />} />


        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;