import React from "react";
import { 
  FaUsers, 
  FaUserGraduate, 
  FaChalkboardTeacher, 
  FaUserFriends,
  FaChartLine,
  FaCog,
  FaClipboardCheck,
  FaBell,
  FaDatabase
} from "react-icons/fa";

function AdminDashboard() {
  // Admin-specific statistics
  const adminStats = [
    {
      title: "Total Users",
      value: "1,245",
      change: "+12%",
      icon: <FaUsers className="text-2xl" />,
      color: "from-blue-500 to-indigo-600",
    },
    {
      title: "Students",
      value: "850",
      change: "+8%",
      icon: <FaUserGraduate className="text-2xl" />,
      color: "from-brand-teal to-green-500",
    },
    {
      title: "Teachers",
      value: "45",
      change: "+2",
      icon: <FaChalkboardTeacher className="text-2xl" />,
      color: "from-brand-navy to-blue-600",
    },
    {
      title: "Parents",
      value: "350",
      change: "+5%",
      icon: <FaUserFriends className="text-2xl" />,
      color: "from-purple-500 to-pink-500",
    },
  ];

  // Quick actions for admin
  const quickActions = [
    { title: "Manage Users", icon: <FaUsers />, link: "/app/manage-users", color: "bg-blue-500" },
    { title: "System Settings", icon: <FaCog />, link: "/app/settings", color: "bg-gray-500" },
    { title: "View Reports", icon: <FaChartLine />, link: "/app/reports", color: "bg-green-500" },
    { title: "Attendance", icon: <FaClipboardCheck />, link: "/app/attendance", color: "bg-brand-teal" },
    { title: "Add Student", icon: <FaUserGraduate />, link: "/app/addstudent", color: "bg-purple-500" },
    { title: "Add Class", icon: <FaChalkboardTeacher />, link: "/app/addclass", color: "bg-orange-500" },
  ];

  // Recent activities
  const recentActivities = [
    { user: "Admin", action: "Added new teacher - Mr. Ali", time: "10 min ago" },
    { user: "Teacher001", action: "Updated Physics class schedule", time: "25 min ago" },
    { user: "Admin", action: "Reset password for student S101", time: "1 hour ago" },
    { user: "System", action: "Daily backup completed", time: "2 hours ago" },
    { user: "Teacher002", action: "Uploaded Chemistry assignments", time: "3 hours ago" },
  ];

  return (
    <div className="p-4 md:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-light-textPrimary dark:text-dark-textPrimary">
            Admin Dashboard
          </h1>
          <p className="text-light-textSecondary dark:text-dark-textSecondary mt-1">
            System Overview & Management
          </p>
        </div>
        <div className="mt-4 md:mt-0 flex items-center space-x-2">
          <div className="px-4 py-2 bg-light-surface dark:bg-dark-surface rounded-lg border border-light-border dark:border-dark-border">
            <span className="text-sm text-light-textSecondary dark:text-dark-textSecondary">Last login:</span>
            <span className="ml-2 text-sm font-medium text-light-textPrimary dark:text-dark-textPrimary">Today, 9:30 AM</span>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {adminStats.map((stat, index) => (
          <div 
            key={index} 
            className="bg-light-surface dark:bg-dark-surface rounded-xl p-4 shadow border border-light-border dark:border-dark-border"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-light-textSecondary dark:text-dark-textSecondary">{stat.title}</p>
                <p className="text-2xl font-bold mt-2 text-light-textPrimary dark:text-dark-textPrimary">
                  {stat.value}
                </p>
                <p className="text-sm text-green-500 mt-1">
                  <span className="mr-1">↑</span> {stat.change} this month
                </p>
              </div>
              <div className={`p-3 rounded-lg bg-gradient-to-br ${stat.color} text-white`}>
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Quick Actions */}
        <div className="lg:col-span-2">
          <div className="bg-light-surface dark:bg-dark-surface rounded-xl p-4 shadow border border-light-border dark:border-dark-border">
            <h2 className="text-xl font-semibold mb-4 text-light-textPrimary dark:text-dark-textPrimary">
              Quick Actions
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {quickActions.map((action, index) => (
                <a
                  key={index}
                  href={action.link}
                  className="flex flex-col items-center justify-center p-4 bg-light-surfaceMuted dark:bg-dark-surfaceMuted rounded-lg hover:bg-light-accentSoft dark:hover:bg-dark-accentSoft transition-colors text-center"
                >
                  <div className={`p-3 rounded-full ${action.color} text-white mb-2`}>
                    {action.icon}
                  </div>
                  <span className="font-medium text-light-textPrimary dark:text-dark-textPrimary">
                    {action.title}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Recent Activities */}
        <div>
          <div className="bg-light-surface dark:bg-dark-surface rounded-xl p-4 shadow border border-light-border dark:border-dark-border">
            <h2 className="text-xl font-semibold mb-4 text-light-textPrimary dark:text-dark-textPrimary">
              Recent Activities
            </h2>
            <div className="space-y-3">
              {recentActivities.map((activity, index) => (
                <div key={index} className="p-3 bg-light-surfaceMuted dark:bg-dark-surfaceMuted rounded-lg">
                  <div className="flex items-start">
                    <div className={`w-2 h-2 rounded-full mt-2 mr-3 ${
                      activity.user === 'Admin' ? 'bg-red-500' :
                      activity.user === 'System' ? 'bg-blue-500' : 'bg-green-500'
                    }`}></div>
                    <div>
                      <p className="text-sm text-light-textPrimary dark:text-dark-textPrimary">
                        {activity.action}
                      </p>
                      <div className="flex justify-between mt-1">
                        <span className="text-xs text-light-textSecondary dark:text-dark-textSecondary">
                          by {activity.user}
                        </span>
                        <span className="text-xs text-light-textMuted dark:text-dark-textMuted">
                          {activity.time}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* System Status */}
      <div className="bg-light-surface dark:bg-dark-surface rounded-xl p-4 shadow border border-light-border dark:border-dark-border">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-light-textPrimary dark:text-dark-textPrimary">
            System Status
          </h2>
          <div className="flex items-center">
            <div className="w-2 h-2 rounded-full bg-green-500 mr-2"></div>
            <span className="text-sm text-green-500">All Systems Operational</span>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="p-4 bg-light-surfaceMuted dark:bg-dark-surfaceMuted rounded-lg">
            <div className="flex items-center mb-2">
              <FaDatabase className="text-brand-teal mr-2" />
              <span className="font-medium text-light-textPrimary dark:text-dark-textPrimary">Database</span>
            </div>
            <p className="text-sm text-light-textSecondary dark:text-dark-textSecondary">Healthy • 98.5% uptime</p>
          </div>
          
          <div className="p-4 bg-light-surfaceMuted dark:bg-dark-surfaceMuted rounded-lg">
            <div className="flex items-center mb-2">
              <FaBell className="text-green-500 mr-2" />
              <span className="font-medium text-light-textPrimary dark:text-dark-textPrimary">Notifications</span>
            </div>
            <p className="text-sm text-light-textSecondary dark:text-dark-textSecondary">Active • 245 sent today</p>
          </div>
          
          <div className="p-4 bg-light-surfaceMuted dark:bg-dark-surfaceMuted rounded-lg">
            <div className="flex items-center mb-2">
              <FaChartLine className="text-blue-500 mr-2" />
              <span className="font-medium text-light-textPrimary dark:text-dark-textPrimary">Analytics</span>
            </div>
            <p className="text-sm text-light-textSecondary dark:text-dark-textSecondary">Processing • Updated 5 min ago</p>
          </div>
          
          <div className="p-4 bg-light-surfaceMuted dark:bg-dark-surfaceMuted rounded-lg">
            <div className="flex items-center mb-2">
              <FaCog className="text-orange-500 mr-2" />
              <span className="font-medium text-light-textPrimary dark:text-dark-textPrimary">Backup</span>
            </div>
            <p className="text-sm text-light-textSecondary dark:text-dark-textSecondary">Scheduled • Next: 2:00 AM</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;