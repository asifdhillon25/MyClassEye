import React from "react";
import { Link, NavLink } from "react-router-dom";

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
          <div className="h-10 w-10 rounded-lg bg-brand-teal text-white flex items-center justify-center font-bold shadow">
            CE
          </div>
          <span className="text-lg font-semibold text-light-textPrimary dark:text-dark-textPrimary">
            ClassEye
          </span>
        </div>

        <button
          onClick={onToggle}
          className="text-light-textSecondary dark:text-dark-textSecondary hover:text-light-textPrimary dark:hover:text-dark-textPrimary transition"
        >
          ✕
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-5 space-y-2">
        <SidebarItem label="Dashboard" to="/dashboard" />
        <SidebarItem label="AddStudent" to="/addstudent" />
        <SidebarItem label="AddClass" to="/addclass" />
        <SidebarItem label="Attendance" to="/attendance" />
        <SidebarItem label="Reports" to="/reports" />
      </nav>

      {/* Footer / Settings */}
      <div className="px-3 py-4 border-t border-light-border dark:border-dark-border flex flex-col gap-2">
        <SidebarItem label="Settings" />
        {/* Login Link */}
        <SidebarLink label="Login" to="/login" />
      </div>
    </aside>
  );
}

function SidebarItem({ label, to }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `block px-4 py-3 rounded-lg cursor-pointer text-sm font-medium transition-all duration-200
        ${
          isActive
            ? "bg-light-accentSoft dark:bg-dark-accentSoft text-light-accent dark:text-dark-accent font-semibold"
            : "text-light-textSecondary dark:text-dark-textSecondary hover:bg-light-surfaceMuted dark:hover:bg-dark-surfaceMuted hover:text-light-textPrimary dark:hover:text-dark-textPrimary"
        }`
      }
    >
      {label}
    </NavLink>
  );
}

// SidebarLink uses react-router-dom's Link
function SidebarLink({ label, to }) {
  return (
    <Link
      to={to}
      className="px-4 py-3 rounded-lg cursor-pointer text-sm font-medium text-light-textSecondary dark:text-dark-textSecondary hover:bg-light-surfaceMuted dark:hover:bg-dark-surfaceMuted hover:text-light-textPrimary dark:hover:text-dark-textPrimary transition-all duration-200"
    >
      {label}
    </Link>
  );
}
