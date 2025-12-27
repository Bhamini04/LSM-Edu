import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import { AuthProvider } from '@/contexts/AuthContext';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { NotificationProvider } from '@/contexts/NotificationContext';
import { Toaster } from '@/components/ui/toaster';

// Layout
import MainLayout from '@/layouts/MainLayout';
import DashboardLayout from '@/layouts/DashboardLayout';

// Public Pages
import LandingPage from '@/pages/LandingPage';
import LoginPage from '@/pages/auth/LoginPage';
import SignUpPage from '@/pages/auth/SignUpPage';
import ForgotPasswordPage from '@/pages/auth/ForgotPasswordPage';

// Student Pages
import StudentDashboard from '@/pages/student/StudentDashboard';
import CourseListing from '@/pages/student/CourseListing';
import CourseDetail from '@/pages/student/CourseDetail';
import LecturePlayer from '@/pages/student/LecturePlayer';
import QuizPage from '@/pages/student/QuizPage';
import QuizResults from '@/pages/student/QuizResults';
import StudentProgress from '@/pages/student/StudentProgress';
import ProfilePage from '@/pages/student/ProfilePage';
import DiscussionsPage from '@/pages/student/DiscussionsPage';
import AchievementsPage from '@/pages/student/AchievementsPage';
import SchedulePage from '@/pages/student/SchedulePage';
import NotificationsPage from '@/pages/student/NotificationsPage';
import AiHubPage from '@/pages/student/AiHubPage';
import FileManagerPage from '@/pages/student/FileManagerPage';

// Instructor Pages
import InstructorDashboard from '@/pages/instructor/InstructorDashboard';
import CourseManagement from '@/pages/instructor/CourseManagement';

// Admin Pages
import AdminDashboard from '@/pages/admin/AdminDashboard';
import UserManagement from '@/pages/admin/UserManagement';

function App() {
  return (

      <AuthProvider>
        <ThemeProvider>
          <NotificationProvider>
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<MainLayout />}>
                <Route index element={<LandingPage />} />
                <Route path="login" element={<LoginPage />} />
                <Route path="signup" element={<SignUpPage />} />
                <Route path="forgot-password" element={<ForgotPasswordPage />} />
              </Route>

              {/* Student Routes */}
              <Route path="/student" element={<DashboardLayout role="student" />}>
                <Route index element={<StudentDashboard />} />
                <Route path="courses" element={<CourseListing />} />
                <Route path="courses/:courseId" element={<CourseDetail />} />
                <Route path="courses/:courseId/lecture/:lectureId" element={<LecturePlayer />} />
                <Route path="courses/:courseId/quiz/:quizId" element={<QuizPage />} />
                <Route path="courses/:courseId/quiz/:quizId/results" element={<QuizResults />} />
                <Route path="progress" element={<StudentProgress />} />
                <Route path="profile" element={<ProfilePage />} />
                <Route path="discussions" element={<DiscussionsPage />} />
                <Route path="achievements" element={<AchievementsPage />} />
                <Route path="schedule" element={<SchedulePage />} />
                <Route path="notifications" element={<NotificationsPage />} />
                <Route path="ai-hub" element={<AiHubPage />} />
                <Route path="files" element={<FileManagerPage />} />
              </Route>

              {/* Instructor Routes */}
              <Route path="/instructor" element={<DashboardLayout role="instructor" />}>
                <Route index element={<InstructorDashboard />} />
                <Route path="courses" element={<CourseManagement />} />
              </Route>

              {/* Admin Routes */}
              <Route path="/admin" element={<DashboardLayout role="admin" />}>
                <Route index element={<AdminDashboard />} />
                <Route path="users" element={<UserManagement />} />
              </Route>

              {/* Redirect unknown routes */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
            <Toaster />
          </NotificationProvider>
        </ThemeProvider>
      </AuthProvider>
    
  );
}

export default App;