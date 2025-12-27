import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import CourseCard from '@/components/courses/CourseCard';
import CourseProgressRing from '@/components/dashboard/CourseProgressRing';
import DailyStreak from '@/components/dashboard/DailyStreak';
import XpBar from '@/components/dashboard/XpBar';
import Leaderboard from '@/components/dashboard/Leaderboard';
import UpcomingClasses from '@/components/dashboard/UpcomingClasses';

const StudentDashboard = () => {
  const { user } = useAuth();

  const enrolledCourses = [
    {
      id: 1,
      title: 'Advanced React Development',
      instructor: 'Sarah Johnson',
      progress: 65,
      thumbnail: 'React development course with modern practices',
      category: 'Web Development',
    },
    {
      id: 2,
      title: 'Machine Learning Fundamentals',
      instructor: 'Dr. Michael Chen',
      progress: 40,
      thumbnail: 'Introduction to machine learning and AI',
      category: 'Data Science',
    },
    {
      id: 3,
      title: 'UI/UX Design Masterclass',
      instructor: 'Emily Rodriguez',
      progress: 80,
      thumbnail: 'Complete guide to user interface design',
      category: 'Design',
    },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <>
      <Helmet>
        <title>Student Dashboard - EduPro LMS</title>
        <meta name="description" content="Track your learning progress and manage your courses" />
      </Helmet>

      <motion.div variants={container} initial="hidden" animate="show" className="space-y-8">
        {/* Welcome Section */}
        <motion.div
          variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
          className="relative overflow-hidden rounded-2xl bg-card backdrop-blur-sm border border-border p-8"
        >
          <div className="relative z-10">
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Welcome back, {user?.name}! 👋
            </h1>
            <p className="text-muted-foreground">Continue your learning journey where you left off</p>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-500/20 to-purple-600/20 rounded-full blur-3xl" />
        </motion.div>

        {/* Dashboard Widgets */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <CourseProgressRing progress={75} />
            <DailyStreak streak={15} />
            <XpBar xp={1250} level={12} />
            <UpcomingClasses />
          </div>
          <div className="lg:col-span-1">
            <Leaderboard />
          </div>
        </div>

        {/* Enrolled Courses */}
        <motion.div variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-foreground">Continue Learning</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {enrolledCourses.map((course, index) => (
              <CourseCard key={course.id} course={course} delay={index * 0.1} enrolled />
            ))}
          </div>
        </motion.div>
      </motion.div>
    </>
  );
};

export default StudentDashboard;