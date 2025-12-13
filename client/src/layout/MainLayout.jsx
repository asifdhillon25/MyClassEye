import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../pages/sidebar/Sidebar";
import Header from "../pages/header/Header";
import Footer from "../pages/footer/Footer";

function MainLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => setIsSidebarOpen(prev => !prev);

  return (
    <div className="flex min-h-screen bg-light-background dark:bg-dark-background">

      {/* Sidebar */}
      <Sidebar isOpen={isSidebarOpen} onToggle={toggleSidebar} />

      {/* Main column */}
      <div className={`flex flex-col flex-1 min-h-screen transition-all duration-300
        ${isSidebarOpen ? "ml-64" : "ml-0"}`}>
        
        {/* Header */}
        <Header onToggle={toggleSidebar} />

        {/* Page content */}
        <main className="flex-1 p-6">
          <Outlet />
        </main>

        {/* Footer */}
        <Footer />
      </div>

    </div>
  );
}

export default MainLayout;
