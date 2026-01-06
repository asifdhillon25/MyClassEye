import "./App.css";
import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

// Import pages
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import StudentDashboard from "./pages/StudentDashboard";
import TeacherDashboard from "./pages/TeacherDashboard";
import ParentDashboard from "./pages/ParentDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import UserManagement from "./pages/UserManagement"; // ← ADD THIS
import SystemSettings from "./pages/SystemSettings"; // ← ADD THIS
import AddStudent from "./pages/AddStudent";
import SearchStudents from "./pages/SearchStudents";
import AddClass from "./pages/AddClass";
import Attendance from "./pages/Attendance";
import StudentReports from "./pages/StudentReports";
import MainLayout from "./layout/MainLayout";
import Dashboard from "./pages/Dashboard";

export default function App() {
  const router = createBrowserRouter([
    // Public page (no sidebar)
    {
      path: "/",
      element: <LandingPage />,
    },
    
    // Login route (no sidebar)
    {
      path: "/login/:role",
      element: <Login />,
    },

    // App pages (with sidebar) - ALL start with /app
    {
      path: "/app",
      element: <MainLayout />,
      children: [
        // Role-specific dashboards
        { path: "student", element: <StudentDashboard /> },
        { path: "teacher", element: <TeacherDashboard /> },
        { path: "parent", element: <ParentDashboard /> },
        { path: "admin", element: <AdminDashboard /> },
        { path: "dashboard", element: <Dashboard /> },
        
        // Admin-specific pages ← ADD THESE
        { path: "manage-users", element: <UserManagement /> },
        { path: "settings", element: <SystemSettings /> },
        
        // Shared features (accessible from all roles)
        { path: "addstudent", element: <AddStudent /> },
        { path: "searchstudents", element: <SearchStudents /> },
        { path: "addclass", element: <AddClass /> },
        { path: "attendance", element: <Attendance /> },
        { path: "reports", element: <StudentReports /> },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
}