import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Plus, Edit, Trash2, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';

const CourseManagement = () => {
  const courses = [
    { id: 1, title: 'Advanced React Development', status: 'Published', students: 342, lectures: 45 },
    { id: 2, title: 'JavaScript Masterclass', status: 'Published', students: 521, lectures: 52 },
    { id: 3, title: 'Web Design Fundamentals', status: 'Draft', students: 0, lectures: 23 },
    { id: 4, title: 'Node.js Backend Development', status: 'Published', students: 189, lectures: 38 },
  ];

  const handleAction = (action) => {
    toast({
      title: '🚧 This feature isn\'t implemented yet',
      description: 'You can request it in your next prompt! 🚀',
    });
  };

  return (
    <>
      <Helmet>
        <title>Course Management - EduPro LMS</title>
        <meta name="description" content="Manage and create your courses" />
      </Helmet>

      <div className="space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between"
        >
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Course Management</h1>
            <p className="text-gray-400 text-lg">Create and manage your courses</p>
          </div>
          <Button
            onClick={() => handleAction('create')}
            className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
          >
            <Plus className="w-4 h-4 mr-2" />
            Create New Course
          </Button>
        </motion.div>

        {/* Courses List */}
        <div className="space-y-4">
          {courses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-600/10 rounded-2xl blur-xl" />
              <div className="relative bg-slate-900/50 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-semibold text-white">{course.title}</h3>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          course.status === 'Published'
                            ? 'bg-green-500/20 text-green-400'
                            : 'bg-yellow-500/20 text-yellow-400'
                        }`}
                      >
                        {course.status}
                      </span>
                    </div>
                    <div className="flex gap-6 text-sm text-gray-400">
                      <span>{course.students} students enrolled</span>
                      <span>{course.lectures} lectures</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      onClick={() => handleAction('view')}
                      variant="outline"
                      size="icon"
                      className="border-purple-500/50 hover:bg-purple-500/10"
                    >
                      <Eye className="w-4 h-4" />
                    </Button>
                    <Button
                      onClick={() => handleAction('edit')}
                      variant="outline"
                      size="icon"
                      className="border-blue-500/50 hover:bg-blue-500/10"
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      onClick={() => handleAction('delete')}
                      variant="outline"
                      size="icon"
                      className="border-red-500/50 hover:bg-red-500/10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </>
  );
};

export default CourseManagement;