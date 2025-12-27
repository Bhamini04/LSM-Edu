import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  BookOpen,
  BarChart3,
  Users,
  Settings,
  FolderOpen,
  Trophy,
  MessageSquare,
  Calendar,
  Folder,
  BrainCircuit,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const studentLinks = [
  { to: '/student', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/student/courses', icon: BookOpen, label: 'My Courses' },
  { to: '/student/progress', icon: BarChart3, label: 'Progress' },
  { to: '/student/achievements', icon: Trophy, label: 'Achievements' },
  { to: '/student/schedule', icon: Calendar, label: 'Schedule' },
  { to: '/student/discussions', icon: MessageSquare, label: 'Discussions' },
  { to: '/student/files', icon: Folder, label: 'My Files' },
  { to: '/student/ai-hub', icon: BrainCircuit, label: 'AI Hub' },
  { to: '/student/profile', icon: Settings, label: 'Settings' },
];

const instructorLinks = [
  { to: '/instructor', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/instructor/courses', icon: FolderOpen, label: 'My Courses' },
  { to: '#', icon: Users, label: 'Students' },
  { to: '#', icon: BarChart3, label: 'Analytics' },
  { to: '#', icon: Settings, label: 'Settings' },
];

const adminLinks = [
  { to: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/admin/users', icon: Users, label: 'Users' },
  { to: '#', icon: BookOpen, label: 'Courses' },
  { to: '#', icon: BarChart3, label: 'Analytics' },
  { to: '#', icon: Settings, label: 'Settings' },
];

const Sidebar = ({ role }) => {
  const location = useLocation();
  const links = role === 'student' ? studentLinks : role === 'instructor' ? instructorLinks : adminLinks;

  return (
    <motion.aside
      initial={{ x: -300 }}
      animate={{ x: 0 }}
      className="fixed left-0 top-0 h-full w-64 bg-slate-900/50 backdrop-blur-lg border-r border-purple-500/20 p-4 pt-20"
    >
      <nav className="space-y-2">
        {links.map((link) => {
          const isActive = location.pathname.startsWith(link.to) && link.to !== '/student' || location.pathname === link.to;
          const Icon = link.icon;

          return (
            <Link
              key={link.to}
              to={link.to}
              className={cn(
                'flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200',
                isActive
                  ? 'bg-gradient-to-r from-blue-500/20 to-purple-600/20 text-white border border-purple-500/30'
                  : 'text-gray-400 hover:text-white hover:bg-slate-800/50'
              )}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{link.label}</span>
            </Link>
          );
        })}
      </nav>
    </motion.aside>
  );
};

export default Sidebar;