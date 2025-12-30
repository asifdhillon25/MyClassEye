import React from "react";

function TeacherDashboard() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-light-textPrimary dark:text-dark-textPrimary mb-4">
        Teacher Dashboard
      </h1>
      <p className="text-light-textSecondary dark:text-dark-textSecondary">
        Welcome, Teacher! Manage classes, track attendance, and view student analytics.
      </p>
      {/* Add teacher-specific content */}
    </div>
  );
}

export default TeacherDashboard;