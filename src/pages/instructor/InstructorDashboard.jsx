import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { BookOpen, Users, DollarSign, TrendingUp, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from '@/components/ui/use-toast';

const InstructorDashboard = () => {
  const { user } = useAuth();

  const stats = [
    { icon: BookOpen, label: 'Total Courses', value: '8', change: '+2', color: 'from-blue-500 to-cyan-500' },
    { icon: Users, label: 'Total Students', value: '1,247', change: '+125', color: 'from-purple-500 to-pink-500' },
    { icon: DollarSign, label: 'Revenue', value: '$12,450', change: '+8%', color: 'from-green-500 to-emerald-500' },
    { icon: TrendingUp, label: 'Avg Rating', value: '4.8', change: '+0.2', color: 'from-orange-500 to-yellow-500' },
  ];

  const recentCourses = [
    { id: 1, title: 'Advanced React Development', students: 342, rating: 4.9, revenue: '$3,420' },
    { id: 2, title: 'JavaScript Masterclass', students: 521, rating: 4.8, revenue: '$5,210' },
    { id: 3, title: 'Web Design Fundamentals', students: 189, rating: 4.7, revenue: '$1,890' },
  ];

  const handleCreateCourse = () => {
    toast({
      title: '🚧 This feature isn\'t implemented yet',
      description: 'You can request it in your next prompt! 🚀',
    });
  };

  return (
    <>
      <Helmet>
        <title>Instructor Dashboard - EduPro LMS</title>
        <meta name="description" content="Manage your courses and track student performance" />
      </Helmet>

      <div className="space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between"
        >
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Welcome, {user?.name}!</h1>
            <p className="text-gray-400 text-lg">Here's what's happening with your courses</p>
          </div>
          <Button
            onClick={handleCreateCourse}
            className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
          >
            <Plus className="w-4 h-4 mr-2" />
            Create Course
          </Button>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="relative group"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-20 rounded-2xl blur-xl group-hover:opacity-30 transition-opacity`} />
                <div className="relative bg-slate-900/50 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-6">
                  <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center mb-4`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex items-end justify-between">
                    <div>
                      <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                      <div className="text-sm text-gray-400">{stat.label}</div>
                    </div>
                    <div className="text-sm text-green-400 font-semibold">{stat.change}</div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Recent Courses */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="text-2xl font-bold text-white mb-6">Your Courses</h2>
          <div className="space-y-4">
            {recentCourses.map((course, index) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-600/10 rounded-2xl blur-xl" />
                <div className="relative bg-slate-900/50 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-white mb-2">{course.title}</h3>
                      <div className="flex gap-6 text-sm text-gray-400">
                        <span>{course.students} students</span>
                        <span>⭐ {course.rating} rating</span>
                        <span className="text-green-400">{course.revenue}</span>
                      </div>
                    </div>
                    <Button variant="outline" className="border-purple-500/50 hover:bg-purple-500/10">
                      Manage
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default InstructorDashboard;