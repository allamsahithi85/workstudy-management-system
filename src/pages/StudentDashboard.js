import React from "react";
import { useNavigate } from "react-router-dom";

function StudentDashboard() {
  const navigate = useNavigate();

  return (
    <div>

      {/* NAVBAR */}
      <div className="navbar">
        <div className="portal-title">Student Work-Study Portal</div>
        <button className="logout-btn" onClick={() => navigate("/")}>
          Logout
        </button>
      </div>

      {/* DASHBOARD */}
      <div className="dashboard-container">

        {/* Welcome */}
        <div className="welcome-section">
          <h2>Welcome, Priya 👋</h2>
          <p>Here is your work-study overview and recent activity.</p>
        </div>

        {/* Stats */}
        <div className="stats-container">

          <div className="stat-card">
            <h4>Total Work Hours</h4>
            <h2>18 hrs</h2>
            <div className="progress-bar">
              <div className="progress-fill"></div>
            </div>
          </div>

          <div className="stat-card">
            <h4>Assigned Job</h4>
            <h2>Library Assistant</h2>
          </div>

          <div className="stat-card">
            <h4>Payment Status</h4>
            <h2>Pending</h2>
          </div>

        </div>

        {/* Profile Section */}
        <div className="profile-box">
          <h3>Profile Information</h3>
          <p><strong>Name:</strong> Priya</p>
          <p><strong>Department:</strong> EEE</p>
          <p><strong>Year:</strong> 3rd Year</p>
        </div>

        {/* Activity */}
        <div className="activity-box">
          <h3>Recent Activity</h3>
          <p>✔ Logged 4 hours yesterday</p>
          <p>✔ Applied for Lab Assistant role</p>
          <p>✔ Attendance marked successfully</p>
        </div>

      </div>
    </div>
  );
}

export default StudentDashboard;