import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const nav = useNavigate();

  const handleLogout = async () => {
    await logout();   // clear backend session + user state
    nav("/login");    // redirect to login
  };

  return (
    <div className="nav">
      <div className="brand">Smart Task Scheduler</div>
      <div className="row">
        {user ? (
          <>
            <Link className="tab" to="/">Dashboard</Link>
            <Link className="tab" to="/tasks">Tasks</Link>
            <Link className="tab" to="/calendar">Calendar</Link>
            <Link className="tab" to="/profile">Profile</Link>
            <span className="badge">{user.name}</span>
            <button className="btn btn-outline" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link className="tab" to="/login">Login</Link>
            <Link className="tab" to="/register">Register</Link>
          </>
        )}
      </div>
    </div>
  );
}
