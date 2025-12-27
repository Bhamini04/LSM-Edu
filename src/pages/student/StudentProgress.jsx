import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Trophy, Target, Clock, TrendingUp, Award, BookOpen } from 'lucide-react';
import ProgressChart from '@/components/dashboard/ProgressChart';

const StudentProgress = () => {
  const stats = [
    { icon: BookOpen, label: 'Courses Completed', value: '3', total: '8', color: 'from-blue-500 to-cyan-500' },
    { icon: Trophy, label: 'Quiz Score Average', value: '87%', color: 'from-purple-500 to-pink-500' },
    { icon: Clock, label: 'Total Hours', value: '124', color: 'from-green-500 to-emerald-500' },
    { icon: Target, label: 'Current Streak', value: '15 days', color: 'from-orange-500 to-yellow-500' },
  ];

  const certificates = [
    { id: 1, course: 'Advanced React Development', date: 'Dec 15, 2024', image: 'React development certificate' },
    { id: 2, course: 'UI/UX Design Masterclass', date: 'Dec 10, 2024', image: 'UI/UX design certificate' },
    { id: 3, course: 'JavaScript Fundamentals', date: 'Nov 28, 2024', image: 'JavaScript fundamentals certificate' },
  ];

  const courseProgress = [
    { course: 'Machine Learning Fundamentals', progress: 40, hoursSpent: 18, totalHours: 45 },
    { course: 'Advanced React Development', progress: 100, hoursSpent: 32, totalHours: 32 },
    { course: 'UI/UX Design Masterclass', progress: 100, hoursSpent: 28, totalHours: 28 },
    { course: 'Python for Data Science', progress: 25, hoursSpent: 12, totalHours: 48 },
  ];

  return (
    <>
      <Helmet>
        <title>My Progress - EduPro LMS</title>
        <meta name="description" content="Track your learning progress and achievements" />
      </Helmet>

      <div className="space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl font-bold text-foreground mb-4">Learning Analytics</h1>
          <p className="text-muted-foreground text-lg">Track your progress and celebrate achievements</p>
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
                <div className="relative bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-6">
                  <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center mb-4`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-foreground mb-1">
                    {stat.value}
                    {stat.total && <span className="text-muted-foreground text-lg">/{stat.total}</span>}
                  </div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Progress Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <ProgressChart />
        </motion.div>

        {/* Course Progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="space-y-4"
        >
          <h2 className="text-2xl font-bold text-white mb-4">Course Progress</h2>
          {courseProgress.map((course, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + index * 0.1 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-600/10 rounded-2xl blur-xl" />
              <div className="relative bg-slate-900/50 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-white">{course.course}</h3>
                    <p className="text-sm text-gray-400">
                      {course.hoursSpent}h / {course.totalHours}h spent
                    </p>
                  </div>
                  <div className="text-2xl font-bold text-blue-400">{course.progress}%</div>
                </div>
                <div className="h-3 bg-slate-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${course.progress}%` }}
                    transition={{ duration: 1, delay: 0.8 + index * 0.1 }}
                    className={`h-full rounded-full ${
                      course.progress === 100
                        ? 'bg-gradient-to-r from-green-500 to-emerald-600'
                        : 'bg-gradient-to-r from-blue-500 to-purple-600'
                    }`}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Certificates */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <div className="flex items-center gap-2 mb-6">
            <Award className="w-6 h-6 text-yellow-400" />
            <h2 className="text-2xl font-bold text-foreground">Earned Certificates</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certificates.map((cert, index) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.9 + index * 0.1 }}
                whileHover={{ y: -10, rotateY: 5 }}
                className="relative group cursor-pointer"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/20 to-orange-600/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all" />
                <div className="relative bg-card/50 backdrop-blur-sm border border-border rounded-2xl overflow-hidden">
                  <div className="aspect-[4/3] bg-gradient-to-br from-yellow-500/20 to-orange-600/20 flex items-center justify-center">
                    <Award className="w-16 h-16 text-yellow-400" />
                  </div>
                  <div className="p-4">
                    <h3 className="text-foreground font-semibold mb-2">{cert.course}</h3>
                    <p className="text-sm text-muted-foreground">{cert.date}</p>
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

export default StudentProgress;