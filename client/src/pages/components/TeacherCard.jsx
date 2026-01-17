import React from "react";

export default function TeacherCard({ teacher }) {
  return (
    <div className="bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-4 rounded-xl shadow hover:shadow-md transition">
      <h3 className="text-lg font-semibold text-light-textPrimary dark:text-dark-textPrimary">
        {teacher.name}
      </h3>
      <p className="text-sm text-light-textSecondary dark:text-dark-textSecondary">
        {teacher.designation} - {teacher.department}
      </p>
      <p className="text-sm text-light-textSecondary dark:text-dark-textSecondary">
        ID: {teacher.teacherId}
      </p>
      <p className="text-sm text-light-textSecondary dark:text-dark-textSecondary">
        Phone: {teacher.phone}
      </p>
    </div>
  );
}
