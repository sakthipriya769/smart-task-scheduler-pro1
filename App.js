import React from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import Calendar from "./pages/Calendar";
import Profile from "./pages/Profile";
import Login from "./pages/Login";
import Register from "./pages/Register";
import { AuthProvider, useAuth } from "./context/AuthContext";

// Protected wrapper
function Protected({ children }) {
  const { user, loading } = useAuth()
  if (loading) return <div className="card">Loading...</div>
  if (!user) return <Navigate to="/login" />
  return children
}

export default function App() {
  const location = useLocation()
  const hideNavbar = location.pathname === "/login" || location.pathname === "/register"

  return (
    <AuthProvider>
      {!hideNavbar && <Navbar />}
      <div className="container">
        <Routes>
          {/* 👉 Default page after login: Tasks */}
          <Route path="/" element={<Navigate to="/tasks" />} />
          
          <Route path="/dashboard" element={<Protected><Dashboard /></Protected>} />
          <Route path="/tasks" element={<Protected><Tasks /></Protected>} />
          <Route path="/calendar" element={<Protected><Calendar /></Protected>} />
          <Route path="/profile" element={<Protected><Profile /></Protected>} />
          
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* Catch all → redirect to tasks */}
          <Route path="*" element={<Navigate to='/tasks' />} />
        </Routes>
      </div>
    </AuthProvider>
  )
}
