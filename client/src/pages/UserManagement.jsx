import React, { useState } from "react";
import { 
  FaUserPlus, 
  FaEdit, 
  FaTrash, 
  FaSearch, 
  FaFilter,
  FaUserGraduate,
  FaChalkboardTeacher,
  FaUserFriends,
  FaUserShield
} from "react-icons/fa";

const UserManagement = () => {
  // Sample user data
  const [users, setUsers] = useState([
    { id: 1, name: "Ali Khan", email: "ali@example.com", role: "student", status: "active", joinDate: "2024-01-15" },
    { id: 2, name: "Sara Ahmed", email: "sara@example.com", role: "teacher", status: "active", joinDate: "2024-01-10" },
    { id: 3, name: "Mr. Raza", email: "raza@example.com", role: "teacher", status: "active", joinDate: "2024-01-05" },
    { id: 4, name: "Parent Ali", email: "parent@example.com", role: "parent", status: "inactive", joinDate: "2024-01-20" },
    { id: 5, name: "Admin User", email: "admin@example.com", role: "admin", status: "active", joinDate: "2024-01-01" },
    { id: 6, name: "Fatima Noor", email: "fatima@example.com", role: "student", status: "active", joinDate: "2024-01-18" },
    { id: 7, name: "Mr. Hassan", email: "hassan@example.com", role: "teacher", status: "active", joinDate: "2024-01-12" },
    { id: 8, name: "Parent Sara", email: "parent2@example.com", role: "parent", status: "active", joinDate: "2024-01-22" },
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [filterRole, setFilterRole] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");

  // Filter users based on search and filters
  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = filterRole === "all" || user.role === filterRole;
    const matchesStatus = filterStatus === "all" || user.status === filterStatus;
    
    return matchesSearch && matchesRole && matchesStatus;
  });

  // Role icons mapping
  const roleIcons = {
    student: <FaUserGraduate className="text-blue-500" />,
    teacher: <FaChalkboardTeacher className="text-green-500" />,
    parent: <FaUserFriends className="text-purple-500" />,
    admin: <FaUserShield className="text-red-500" />,
  };

  // Role colors mapping
  const roleColors = {
    student: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
    teacher: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
    parent: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
    admin: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
  };

  // Status colors mapping
  const statusColors = {
    active: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
    inactive: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200",
    pending: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  };

  // Handle delete user
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      setUsers(users.filter(user => user.id !== id));
    }
  };

  // Handle add new user (simulated)
  const handleAddUser = () => {
    const newUser = {
      id: users.length + 1,
      name: `New User ${users.length + 1}`,
      email: `newuser${users.length + 1}@example.com`,
      role: "student",
      status: "active",
      joinDate: new Date().toISOString().split('T')[0]
    };
    setUsers([...users, newUser]);
  };

  return (
    <div className="min-h-screen p-4 md:p-6 bg-light-background dark:bg-dark-background">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-light-textPrimary dark:text-dark-textPrimary mb-2">
            User Management
          </h1>
          <p className="text-light-textSecondary dark:text-dark-textSecondary">
            Manage all users in the system - students, teachers, parents, and admins
          </p>
        </div>

        {/* Action Bar */}
        <div className="bg-light-surface dark:bg-dark-surface rounded-xl p-4 mb-6 shadow border border-light-border dark:border-dark-border">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Search Bar */}
            <div className="flex-1">
              <div className="relative">
                <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-light-textMuted dark:text-dark-textMuted" />
                <input
                  type="text"
                  placeholder="Search users by name or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-lg border border-light-border dark:border-dark-border bg-light-background dark:bg-dark-background text-light-textPrimary dark:text-dark-textPrimary focus:outline-none focus:ring-2 focus:ring-brand-teal"
                />
              </div>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-3">
              <div className="flex items-center space-x-2">
                <FaFilter className="text-light-textSecondary dark:text-dark-textSecondary" />
                <select
                  value={filterRole}
                  onChange={(e) => setFilterRole(e.target.value)}
                  className="px-3 py-2 rounded-lg border border-light-border dark:border-dark-border bg-light-background dark:bg-dark-background text-light-textPrimary dark:text-dark-textPrimary focus:outline-none focus:ring-2 focus:ring-brand-teal"
                >
                  <option value="all">All Roles</option>
                  <option value="student">Students</option>
                  <option value="teacher">Teachers</option>
                  <option value="parent">Parents</option>
                  <option value="admin">Admins</option>
                </select>
              </div>

              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-3 py-2 rounded-lg border border-light-border dark:border-dark-border bg-light-background dark:bg-dark-background text-light-textPrimary dark:text-dark-textPrimary focus:outline-none focus:ring-2 focus:ring-brand-teal"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="pending">Pending</option>
              </select>

              {/* Add User Button */}
              <button
                onClick={handleAddUser}
                className="flex items-center gap-2 px-4 py-2 bg-brand-teal text-white rounded-lg hover:bg-light-primaryHover dark:hover:bg-dark-primaryHover transition-colors"
              >
                <FaUserPlus />
                Add User
              </button>
            </div>
          </div>
        </div>

        {/* Users Table */}
        <div className="bg-light-surface dark:bg-dark-surface rounded-xl shadow border border-light-border dark:border-dark-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-light-border dark:divide-dark-border">
              <thead className="bg-light-surfaceMuted dark:bg-dark-surfaceMuted">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-light-textSecondary dark:text-dark-textSecondary uppercase tracking-wider">
                    User
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-light-textSecondary dark:text-dark-textSecondary uppercase tracking-wider">
                    Role
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-light-textSecondary dark:text-dark-textSecondary uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-light-textSecondary dark:text-dark-textSecondary uppercase tracking-wider">
                    Join Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-light-textSecondary dark:text-dark-textSecondary uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-border dark:divide-dark-border">
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-light-surfaceMuted dark:hover:bg-dark-surfaceMuted transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10 rounded-full bg-light-accentSoft dark:bg-dark-accentSoft flex items-center justify-center">
                          {roleIcons[user.role]}
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-light-textPrimary dark:text-dark-textPrimary">
                            {user.name}
                          </div>
                          <div className="text-sm text-light-textSecondary dark:text-dark-textSecondary">
                            {user.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${roleColors[user.role]}`}>
                        {roleIcons[user.role]}
                        <span className="ml-1 capitalize">{user.role}</span>
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${statusColors[user.status]}`}>
                        {user.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-light-textSecondary dark:text-dark-textSecondary">
                      {user.joinDate}
                    </td>
                    <td className="px-6 py-4 text-sm font-medium">
                      <div className="flex space-x-2">
                        <button className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors">
                          <FaEdit />
                        </button>
                        <button 
                          onClick={() => handleDelete(user.id)}
                          className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Empty State */}
          {filteredUsers.length === 0 && (
            <div className="text-center py-12">
              <div className="text-light-textSecondary dark:text-dark-textSecondary">
                No users found matching your criteria
              </div>
            </div>
          )}

          {/* Stats Footer */}
          <div className="px-6 py-4 border-t border-light-border dark:border-dark-border bg-light-surfaceMuted dark:bg-dark-surfaceMuted">
            <div className="flex justify-between items-center text-sm text-light-textSecondary dark:text-dark-textSecondary">
              <div>
                Showing <span className="font-medium">{filteredUsers.length}</span> of <span className="font-medium">{users.length}</span> users
              </div>
              <div className="flex space-x-4">
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-blue-500 mr-2"></div>
                  <span>Student: {users.filter(u => u.role === 'student').length}</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-green-500 mr-2"></div>
                  <span>Teacher: {users.filter(u => u.role === 'teacher').length}</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-red-500 mr-2"></div>
                  <span>Admin: {users.filter(u => u.role === 'admin').length}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-light-surface dark:bg-dark-surface p-4 rounded-lg border border-light-border dark:border-dark-border">
            <div className="text-sm text-light-textSecondary dark:text-dark-textSecondary">Total Users</div>
            <div className="text-2xl font-bold text-light-textPrimary dark:text-dark-textPrimary">{users.length}</div>
          </div>
          <div className="bg-light-surface dark:bg-dark-surface p-4 rounded-lg border border-light-border dark:border-dark-border">
            <div className="text-sm text-light-textSecondary dark:text-dark-textSecondary">Active Users</div>
            <div className="text-2xl font-bold text-green-500">{users.filter(u => u.status === 'active').length}</div>
          </div>
          <div className="bg-light-surface dark:bg-dark-surface p-4 rounded-lg border border-light-border dark:border-dark-border">
            <div className="text-sm text-light-textSecondary dark:text-dark-textSecondary">Students</div>
            <div className="text-2xl font-bold text-blue-500">{users.filter(u => u.role === 'student').length}</div>
          </div>
          <div className="bg-light-surface dark:bg-dark-surface p-4 rounded-lg border border-light-border dark:border-dark-border">
            <div className="text-sm text-light-textSecondary dark:text-dark-textSecondary">Teachers</div>
            <div className="text-2xl font-bold text-green-500">{users.filter(u => u.role === 'teacher').length}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserManagement;