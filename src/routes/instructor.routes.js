import express from "express";
import Course from "../models/Course.js";
import Enrollment from "../models/Enrollment.js";
import { protect, authorizeRoles } from "../middleware/auth.middleware.js";

const router = express.Router();

/* ==============================
   INSTRUCTOR DASHBOARD SUMMARY
   (PHASE 4)
============================== */
router.get(
  "/dashboard",
  protect,
  authorizeRoles("instructor"),
  async (req, res) => {
    try {
      // Instructor courses
      const courses = await Course.find({
        instructor: req.user.id,
      });

      const courseIds = courses.map((c) => c._id);

      // Paid enrollments only
      const enrollments = await Enrollment.find({
        course: { $in: courseIds },
        paymentStatus: "paid",
      });

      const totalCourses = courses.length;
      const totalStudents = enrollments.length;

      const totalRevenue = enrollments.reduce(
        (sum, e) => sum + (e.amountPaid || 0),
        0
      );

      // Course-wise stats
      const courseStats = courses.map((course) => {
        const courseEnrollments = enrollments.filter(
          (e) => String(e.course) === String(course._id)
        );

        const completedStudents = courseEnrollments.filter(
          (e) => e.completed === true
        ).length;

        const revenue = courseEnrollments.reduce(
          (sum, e) => sum + (e.amountPaid || 0),
          0
        );

        return {
          courseId: course._id,
          title: course.title,
          price: course.price,
          totalStudents: courseEnrollments.length,
          completedStudents,
          revenue,
        };
      });

      res.json({
        totalCourses,
        totalStudents,
        totalRevenue,
        courses: courseStats,
      });
    } catch (error) {
      console.error("INSTRUCTOR DASHBOARD ERROR:", error);
      res.status(500).json({ message: "Server error" });
    }
  }
);

/* ==============================
   COURSE COMPLETION STATS
============================== */
router.get(
  "/course/:courseId/stats",
  protect,
  authorizeRoles("instructor"),
  async (req, res) => {
    try {
      const course = await Course.findOne({
        _id: req.params.courseId,
        instructor: req.user.id,
      });

      if (!course) {
        return res.status(404).json({ message: "Course not found" });
      }

      const totalEnrollments = await Enrollment.countDocuments({
        course: course._id,
        paymentStatus: "paid",
      });

      const completedEnrollments = await Enrollment.countDocuments({
        course: course._id,
        paymentStatus: "paid",
        completed: true,
      });

      const revenueData = await Enrollment.aggregate([
        {
          $match: {
            course: course._id,
            paymentStatus: "paid",
          },
        },
        {
          $group: {
            _id: null,
            revenue: { $sum: "$amountPaid" },
          },
        },
      ]);

      res.json({
        totalEnrollments,
        completedEnrollments,
        revenue: revenueData[0]?.revenue || 0,
      });
    } catch (error) {
      console.error("COURSE STATS ERROR:", error);
      res.status(500).json({ message: "Server error" });
    }
  }
);

export default router;
