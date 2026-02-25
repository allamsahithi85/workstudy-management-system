import React from "react";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate();

  return (
    <div className="admin-container">

      {/* SIDEBAR */}
      <div className="admin-sidebar">
        <h2 className="admin-logo">Admin Panel</h2>

        <ul>
          <li>Dashboard</li>
          <li>Manage Jobs</li>
          <li>Applications</li>
          <li>Students</li>
          <li onClick={() => navigate("/")} className="logout-item">
            Logout
          </li>
        </ul>
      </div>

      {/* MAIN CONTENT */}
      <div className="admin-main">

        <h1>Admin Dashboard</h1>

        {/* STAT CARDS */}
        <div className="admin-stats">

          <div className="admin-card">
            <h4>Total Jobs</h4>
            <h2>4</h2>
          </div>

          <div className="admin-card">
            <h4>Total Applications</h4>
            <h2>12</h2>
          </div>

          <div className="admin-card">
            <h4>Active Students</h4>
            <h2>25</h2>
          </div>

        </div>

        {/* JOB MANAGEMENT SECTION */}
        <div className="admin-section">
          <h3>Create New Job</h3>

          <div className="job-form">
            <input placeholder="Job Title" />
            <input placeholder="Description" />
            <button>Create Job</button>
          </div>
        </div>

        {/* APPLICATION TABLE */}
        <div className="admin-section">
          <h3>Recent Applications</h3>

          <table className="admin-table">
            <thead>
              <tr>
                <th>Student Name</th>
                <th>Job Role</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>Priya</td>
                <td>Library Assistant</td>
                <td className="approved">Approved</td>
              </tr>

              <tr>
                <td>Rahul</td>
                <td>Lab Assistant</td>
                <td>Pending</td>
              </tr>
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}

export default AdminDashboard;