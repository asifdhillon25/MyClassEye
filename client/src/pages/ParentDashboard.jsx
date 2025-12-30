import React from "react";

function ParentDashboard() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-light-textPrimary dark:text-dark-textPrimary mb-4">
        Parent Dashboard
      </h1>
      <p className="text-light-textSecondary dark:text-dark-textSecondary">
        Welcome, Parent! Monitor your child's progress, behavior, and school activities.
      </p>
      {/* Add parent-specific content */}
    </div>
  );
}

export default ParentDashboard;