
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';

import App from './App.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Dashboard from './pages/Dashboard.jsx';
import BusinessProfile from './pages/BusinessProfile.jsx';
import MyProducts from './pages/MyProducts.jsx';
import Inquiries from './pages/Inquiries.jsx';
import CustomerDashboard from './pages/CustomerDashboard.jsx';
import CustomerInquiry from './pages/CustomerInquiry.jsx';
import CustomerMyInquiries from './CustomerMyInquiries.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';

import Learning from './pages/Learning.jsx';
import LearningDetails from './pages/LearningDetails.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<App />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/business-profile" element={<BusinessProfile />} />
        <Route path="/my-products" element={<MyProducts />} />
        <Route path="/inquiries" element={<Inquiries />} />

        <Route path="/customer-dashboard" element={<CustomerDashboard />} />
        <Route path="/customer-inquiry" element={<CustomerInquiry />} />
        <Route path="/my-inquiries" element={<CustomerMyInquiries />} />

        <Route path="/admin-dashboard" element={<AdminDashboard />} />

        {/* Learning Pages */}
        <Route path="/learning" element={<Learning />} />
        <Route path="/learning/:topic" element={<LearningDetails />} />

      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
