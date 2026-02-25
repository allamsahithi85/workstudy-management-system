import React from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  return (
    <div className="login-container">
      <div className="login-card">

        <h1 className="login-heading">
          Work-Study Management
        </h1>

        <input 
          type="email" 
          placeholder="Email" 
        />

        <input 
          type="password" 
          placeholder="Password" 
        />

        <button 
          className="student-btn"
          onClick={() => navigate("/student")}
        >
          Login as Student
        </button>

        <button 
          className="admin-btn"
          onClick={() => navigate("/admin")}
        >
          Login as Admin
        </button>

      </div>
    </div>
  );
}

export default Login;