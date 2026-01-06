import React from "react";
import { Link, NavLink } from "react-router-dom";
import { 
  FaHome,
  FaTachometerAlt,
  FaUserGraduate,
  FaChalkboardTeacher,
  FaCalendarCheck,
  FaChartBar,
  FaSearch,
  FaCog,
  FaSignInAlt
} from "react-icons/fa";

export default function Sidebar({ isOpen, onToggle }) {
  return (
    <aside
      className={`fixed inset-y-0 left-0 w-64 bg-light-surface dark:bg-dark-surface border-r border-light-border dark:border-dark-border flex flex-col shadow-lg transform transition-transform duration-300
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
      `}
    >
      {/* Header / Brand */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-light-border dark:border-dark-border">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-gradient-to-r from-brand-teal to-brand-navy text-white flex items-center justify-center font-bold shadow">
            CE
          </div>
          <span className="text-base font-semibold text-light-textPrimary dark:text-dark-textPrimary">
            ClassEye
          </span>
        </div>
      </div>

      {/* Navigation */}
<nav className="flex-1 px-3 py-5 space-y-2">
  <SidebarItem 
    label="Dashboard" 
    to="/app/dashboard" 
    icon={<FaHome />}
  />
  <SidebarItem 
    label="Student Dashboard" 
    to="/app/student" 
    icon={<FaHome />}
  />
  <SidebarItem 
    label="Add Student" 
    to="/app/addstudent" 
    icon={<FaUserGraduate />}
  />
  <SidebarItem 
    label="Search Students" 
    to="/app/searchstudents" 
    icon={<FaSearch />}
  />
  <SidebarItem 
    label="Classes" 
    to="/app/addclass" 
    icon={<FaChalkboardTeacher />}
  />
  <SidebarItem 
    label="Attendance" 
    to="/app/attendance" 
    icon={<FaCalendarCheck />}
  />
  <SidebarItem 
    label="Reports" 
    to="/app/reports" 
    icon={<FaChartBar />}
  />
</nav>
      {/* Footer / Settings */}
      <div className="px-3 py-4 border-t border-light-border dark:border-dark-border flex flex-col gap-2">
        <SidebarItem 
          label="Settings" 
          to="/app/settings" 
          icon={<FaCog />}
        />
        {/* Login Link - Goes back to landing page */}
        <SidebarLink 
          label="Back to Home" 
          to="/" 
          icon={<FaSignInAlt />}
        />
      </div>
    </aside>
  );
}

function SidebarItem({ label, to, icon }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer text-sm font-medium transition-all duration-200
        ${
          isActive
            ? "bg-light-accentSoft dark:bg-dark-accentSoft text-brand-teal dark:text-dark-primary font-semibold"
            : "text-light-textSecondary dark:text-dark-textSecondary hover:bg-light-surfaceMuted dark:hover:bg-dark-surfaceMuted hover:text-light-textPrimary dark:hover:text-dark-textPrimary"
        }`
      }
    >
      <span className="text-lg">{icon}</span>
      <span>{label}</span>
    </NavLink>
  );
}

// SidebarLink uses react-router-dom's Link
function SidebarLink({ label, to, icon }) {
  return (
    <Link
      to={to}
      className="flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer text-sm font-medium text-light-textSecondary dark:text-dark-textSecondary hover:bg-light-surfaceMuted dark:hover:bg-dark-surfaceMuted hover:text-light-textPrimary dark:hover:text-dark-textPrimary transition-all duration-200"
    >
      <span className="text-lg">{icon}</span>
      <span>{label}</span>
    </Link>
  );
}