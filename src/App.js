import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Login from './components/Login';
import AdminDashboard from './components/AdminDashboard';
import UserDashboard from './components/UserDashboard';
import ProtectedRoute from './components/ProtectedRoute';

export default function App(){
  return (
    <BrowserRouter>
      <nav className="nav">
        <Link to="/">Home</Link> | <Link to="/admin">Admin</Link> | <Link to="/user">User</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Login/>} />
        <Route path="/admin" element={<ProtectedRoute roleRequired="ADMIN"><AdminDashboard/></ProtectedRoute>} />
        <Route path="/user" element={<ProtectedRoute roleRequired="USER"><UserDashboard/></ProtectedRoute>} />
      </Routes>
    </BrowserRouter>
  );
}
