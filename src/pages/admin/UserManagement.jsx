import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Search, Filter, Edit, Trash2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';

const UserManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRole, setSelectedRole] = useState('all');

  const users = [
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'student', status: 'Active', joined: 'Jan 15, 2024' },
    { id: 2, name: 'Sarah Johnson', email: 'sarah@example.com', role: 'instructor', status: 'Active', joined: 'Feb 3, 2024' },
    { id: 3, name: 'Mike Chen', email: 'mike@example.com', role: 'student', status: 'Active', joined: 'Mar 10, 2024' },
    { id: 4, name: 'Emily Brown', email: 'emily@example.com', role: 'instructor', status: 'Inactive', joined: 'Apr 22, 2024' },
    { id: 5, name: 'David Lee', email: 'david@example.com', role: 'admin', status: 'Active', joined: 'May 5, 2024' },
  ];

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = selectedRole === 'all' || user.role === selectedRole;
    return matchesSearch && matchesRole;
  });

  const handleAction = (action, userId) => {
    toast({
      title: '🚧 This feature isn\'t implemented yet',
      description: 'You can request it in your next prompt! 🚀',
    });
  };

  return (
    <>
      <Helmet>
        <title>User Management - EduPro LMS</title>
        <meta name="description" content="Manage users and their roles" />
      </Helmet>

      <div className="space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl font-bold text-white mb-2">User Management</h1>
          <p className="text-gray-400 text-lg">Manage users and their permissions</p>
        </motion.div>

        {/* Search and Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-col md:flex-row gap-4"
        >
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-slate-900/50 border-purple-500/30 focus:border-purple-500"
            />
          </div>
          <div className="flex gap-3">
            {['all', 'student', 'instructor', 'admin'].map((role) => (
              <button
                key={role}
                onClick={() => setSelectedRole(role)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  selectedRole === role
                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                    : 'bg-slate-900/50 text-gray-400 hover:text-white border border-purple-500/20'
                }`}
              >
                {role.charAt(0).toUpperCase() + role.slice(1)}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Users Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-600/10 rounded-2xl blur-xl" />
          <div className="relative bg-slate-900/50 backdrop-blur-sm border border-purple-500/20 rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-purple-500/20">
                    <th className="text-left p-4 text-gray-400 font-semibold">Name</th>
                    <th className="text-left p-4 text-gray-400 font-semibold">Email</th>
                    <th className="text-left p-4 text-gray-400 font-semibold">Role</th>
                    <th className="text-left p-4 text-gray-400 font-semibold">Status</th>
                    <th className="text-left p-4 text-gray-400 font-semibold">Joined</th>
                    <th className="text-left p-4 text-gray-400 font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((user, index) => (
                    <motion.tr
                      key={user.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + index * 0.05 }}
                      className="border-b border-purple-500/10 last:border-0 hover:bg-slate-800/30 transition-colors"
                    >
                      <td className="p-4 text-white font-medium">{user.name}</td>
                      <td className="p-4 text-gray-400">{user.email}</td>
                      <td className="p-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          user.role === 'admin'
                            ? 'bg-red-500/20 text-red-400'
                            : user.role === 'instructor'
                            ? 'bg-blue-500/20 text-blue-400'
                            : 'bg-green-500/20 text-green-400'
                        }`}>
                          {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                        </span>
                      </td>
                      <td className="p-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          user.status === 'Active'
                            ? 'bg-green-500/20 text-green-400'
                            : 'bg-gray-500/20 text-gray-400'
                        }`}>
                          {user.status}
                        </span>
                      </td>
                      <td className="p-4 text-gray-400">{user.joined}</td>
                      <td className="p-4">
                        <div className="flex gap-2">
                          <Button
                            onClick={() => handleAction('edit', user.id)}
                            variant="outline"
                            size="icon"
                            className="border-blue-500/50 hover:bg-blue-500/10"
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            onClick={() => handleAction('delete', user.id)}
                            variant="outline"
                            size="icon"
                            className="border-red-500/50 hover:bg-red-500/10"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>

        {filteredUsers.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg">No users found matching your criteria</p>
          </div>
        )}
      </div>
    </>
  );
};

export default UserManagement;