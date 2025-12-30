import React from "react";
import { FaUsers, FaUserGraduate, FaChalkboardTeacher, FaChartLine } from "react-icons/fa";

function Dashboard() {
  const stats = [
    {
      title: "Total Students",
      value: "1,245",
      change: "+5%",
      icon: <FaUsers className="text-2xl" />,
      color: "bg-gradient-to-br from-brand-teal to-brand-aqua",
      link: "/searchstudents"
    },
    {
      title: "New Students This Month",
      value: "190",
      icon: <FaUserGraduate className="text-2xl" />,
      color: "bg-gradient-to-br from-brand-navy to-brand-teal",
      link: "/addstudent"
    },
    {
      title: "Total Faculty",
      value: "56",
      icon: <FaChalkboardTeacher className="text-2xl" />,
      color: "bg-gradient-to-br from-brand-teal to-brand-navy",
      link: "/searchstudents"
    },
    {
      title: "Attendance Rate",
      value: "94%",
      change: "+2%",
      icon: <FaChartLine className="text-2xl" />,
      color: "bg-gradient-to-br from-brand-aqua to-brand-navy",
      link: "/attendance"
    }
  ];

  return (
    <div className="p-4 md:p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-light-textPrimary dark:text-dark-textPrimary">
          Dashboard Overview
        </h1>
        <p className="text-light-textSecondary dark:text-dark-textSecondary mt-1">
          Welcome back! Here's what's happening today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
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
                {stat.change && (
                  <p className="text-sm text-green-500 mt-1 flex items-center">
                    <span className="mr-1">↑</span> {stat.change} from last month
                  </p>
                )}
              </div>
              <div className={`p-3 rounded-lg ${stat.color} text-white`}>
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity - WITH HORIZONTAL BORDERS */}
        <div className="lg:col-span-2 bg-light-surface dark:bg-dark-surface rounded-xl p-4 shadow border border-light-border dark:border-dark-border">
          <h2 className="text-xl font-semibold mb-4 text-light-textPrimary dark:text-dark-textPrimary">
            Recent Activity
          </h2>
          <div className="space-y-0 border border-light-border dark:border-dark-border rounded-lg overflow-hidden">
            {[
              { 
                activity: "Physics class attendance marked", 
                detail: "Grade 10-A",
                time: "10:30 AM",
                icon: "✓"
              },
              { 
                activity: "New student enrolled", 
                detail: "Ali Ahmed",
                time: "09:15 AM",
                icon: "👤"
              },
              { 
                activity: "Monthly reports generated", 
                detail: "All Classes",
                time: "Yesterday",
                icon: "📊"
              },
              { 
                activity: "New class added", 
                detail: "Computer Science 101",
                time: "2 days ago",
                icon: "🏫"
              },
            ].map((item, index, array) => (
              <div 
                key={index} 
                className={`flex items-start space-x-3 p-4 hover:bg-light-surfaceMuted dark:hover:bg-dark-surfaceMuted transition-colors ${
                  index !== array.length - 1 ? 'border-b border-light-border dark:border-dark-border' : ''
                }`}
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-teal/10 dark:bg-dark-primary/20 flex items-center justify-center">
                  <span className="text-brand-teal dark:text-dark-primary">{item.icon}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-light-textPrimary dark:text-dark-textPrimary truncate">
                    {item.activity}
                  </p>
                  <div className="flex justify-between items-center mt-1">
                    <span className="text-sm text-light-textSecondary dark:text-dark-textSecondary">
                      {item.detail}
                    </span>
                    <span className="text-xs text-light-textMuted dark:text-dark-textMuted px-2 py-1 rounded">
                      {item.time}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Tasks - WITH HORIZONTAL BORDERS */}
        <div className="bg-light-surface dark:bg-dark-surface rounded-xl p-4 shadow border border-light-border dark:border-dark-border">
          <h2 className="text-xl font-semibold mb-4 text-light-textPrimary dark:text-dark-textPrimary">
            Upcoming Tasks
          </h2>
          <div className="space-y-0 border border-light-border dark:border-dark-border rounded-lg overflow-hidden">
            {[
              { task: "Submit monthly reports", due: "Tomorrow", priority: "High" },
              { task: "Schedule parent-teacher meetings", due: "In 3 days", priority: "Medium" },
              { task: "Update class syllabi", due: "Next week", priority: "Low" },
              { task: "Prepare mid-term exams", due: "2 weeks", priority: "Medium" },
            ].map((task, index, array) => (
              <div 
                key={index} 
                className={`p-4 hover:bg-light-surfaceMuted dark:hover:bg-dark-surfaceMuted transition-colors ${
                  index !== array.length - 1 ? 'border-b border-light-border dark:border-dark-border' : ''
                }`}
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <p className="font-medium text-light-textPrimary dark:text-dark-textPrimary">{task.task}</p>
                    <p className="text-sm text-light-textSecondary dark:text-dark-textSecondary mt-1">Due: {task.due}</p>
                  </div>
                  <span className={`ml-3 px-3 py-1 rounded-full text-xs font-medium ${
                    task.priority === 'High' 
                      ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                      : task.priority === 'Medium'
                      ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                      : 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                  }`}>
                    {task.priority}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;