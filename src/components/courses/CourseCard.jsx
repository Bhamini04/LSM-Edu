import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Clock, Users, Star, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

const CourseCard = ({ course, delay = 0, enrolled = false }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      whileHover={{ y: -10, rotateY: 5 }}
      className="relative group"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-600/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all" />

      <div className="relative bg-slate-900/50 backdrop-blur-sm border border-purple-500/20 rounded-2xl overflow-hidden h-full flex flex-col">
        {/* Thumbnail */}
        <div className="relative h-48 overflow-hidden">
          <img
            alt={course.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            src={
              course.thumbnail ||
              "https://images.unsplash.com/photo-1517857974512-a7ff41e43896"
            }
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent" />

          {enrolled && (
            <div className="absolute top-4 right-4 bg-green-500/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-white">
              Enrolled
            </div>
          )}

          <div className="absolute bottom-4 left-4">
            <span className="px-3 py-1 bg-blue-500/90 backdrop-blur-sm rounded-full text-xs font-semibold text-white">
              {course.category}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 flex-1 flex flex-col">
          <h3 className="text-xl font-bold text-white mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">
            {course.title}
          </h3>

          {/* ✅ FIXED: instructor name */}
          <p className="text-gray-400 text-sm mb-4">
            by {course.instructor?.name || "Unknown Instructor"}
          </p>

          {enrolled && course.progress !== undefined && (
            <div className="mb-4">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-400">Progress</span>
                <span className="text-blue-400 font-semibold">
                  {course.progress}%
                </span>
              </div>
              <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${course.progress}%` }}
                  transition={{ duration: 1, delay: delay + 0.3 }}
                  className="h-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"
                />
              </div>
            </div>
          )}

          {!enrolled && (
            <div className="flex items-center gap-4 text-sm text-gray-400 mb-4">
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>{course.duration || "8h 30m"}</span>
              </div>
              <div className="flex items-center gap-1">
                <Users className="w-4 h-4" />
                <span>{course.students || "2.4k"}</span>
              </div>
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span>{course.rating || "4.8"}</span>
              </div>
            </div>
          )}

          <div className="mt-auto">
            {/* ✅ FIXED: MongoDB _id */}
            <Link to={`/student/courses/${course._id}`}>
              <Button
                className={`w-full ${
                  enrolled
                    ? "bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                    : "bg-slate-800 hover:bg-slate-700"
                } group`}
              >
                {enrolled ? (
                  <>
                    <Play className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                    Continue Learning
                  </>
                ) : (
                  "View Details"
                )}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default CourseCard;
