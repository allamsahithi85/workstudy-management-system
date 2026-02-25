import React from "react";
import { Link, Outlet } from "react-router-dom";

function StudentLayout() {
  return (
    <div className="container">
      <div className="sidebar">
        <h2>WorkStudy</h2>
        <Link to="dashboard">Dashboard</Link>
        <Link to="assigned">Assigned Work</Link>
        <Link to="hours">Work Hours</Link>
        <Link to="reports">Reports</Link>
        <Link to="/login">Logout</Link>
      </div>

      <div className="main">
        <Outlet />
      </div>
    </div>
  );
}

export default StudentLayout;