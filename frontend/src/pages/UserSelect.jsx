import React from "react";
import { useNavigate } from "react-router-dom";
import "./UserSelect.css";

export default function UserSelect() {
  const navigate = useNavigate();

  return (
    <div className="user-select-wrapper">
      <div className="user-select-card">

        <h2 className="title">Select User Type</h2>

        <button
          className="user-btn"
          onClick={() => navigate("/student-login")}
        >
          Student
        </button>

        <button
          className="user-btn"
          onClick={() => navigate("/teacher-login")}
        >
          Teacher
        </button>

        <button
          className="user-btn"
          onClick={() => navigate("/parent-login")}
        >
          Parent
        </button>

      </div>
    </div>
  );
}
