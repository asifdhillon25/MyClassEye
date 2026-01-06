import React from "react";
import { useParams, Link } from "react-router-dom";

function Login() {
  const { role } = useParams();
  
  const roleConfig = {
    student: {
      title: "Student Login",
      dashboardPath: "/app/student"
    },
    teacher: {
      title: "Teacher Login",
      dashboardPath: "/app/teacher"
    },
    parent: {
      title: "Parent Login", 
      dashboardPath: "/app/parent"
    },
    admin: {
      title: "Admin Login",
      dashboardPath: "/app/admin"
    }
  };

  const config = roleConfig[role] || roleConfig.student;

  return (
    <div className="min-h-screen bg-light-background dark:bg-dark-background flex flex-col items-center justify-center p-4">
      <div className="bg-light-surface dark:bg-dark-surface rounded-2xl shadow-soft-lg p-8 max-w-md w-full border border-light-border dark:border-dark-border">
        
        <div className="text-center mb-6">
          <div className="inline-flex p-3 rounded-lg bg-gradient-to-r from-brand-teal to-brand-navy text-white mb-4">
            <span className="text-2xl">🔐</span>
          </div>
          <h1 className="text-2xl font-bold text-light-textPrimary dark:text-dark-textPrimary">
            {config.title}
          </h1>
          <p className="text-light-textSecondary dark:text-dark-textSecondary mt-2">
            Demo Login - Click the button below
          </p>
        </div>

        {/* SIMPLE LINK INSTEAD OF FORM */}
        <div className="text-center">
          <Link
            to={config.dashboardPath}
            className="inline-block w-full py-3 bg-brand-teal text-white rounded-lg font-medium hover:bg-light-primaryHover transition-colors"
          >
            Go to {role} Dashboard
          </Link>
        </div>

        <div className="text-center mt-6">
          <Link to="/" className="text-brand-teal hover:underline">
            ← Back to User Selection
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Login;