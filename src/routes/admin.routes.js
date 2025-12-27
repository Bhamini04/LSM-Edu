import express from "express";
import User from "../models/User.js";
import Course from "../models/Course.js";
import Enrollment from "../models/Enrollment.js";
import { protect, authorizeRoles } from "../middleware/auth.middleware.js";

const router = express.Router();

/* ==============================
   ADMIN DASHBOARD OVERVIEW
   (PHASE 4)
============================== */
router.get(
  "/dashboard",
  protect,
  authorizeRoles("admin"),
  async (req, res) => {
    try {
      /* ------------------------
         USER STATS
      ------------------------- */
      const totalUsers = await User.countDocuments();
      const totalStudents = await User.countDocuments({ role: "student" });
      const totalInstructors = await User.countDocuments({
        role: "instructor",
      });

      /* ------------------------
         COURSE STATS
      ------------------------- */
      const totalCourses = await Course.countDocuments();

      /* ------------------------
         ENROLLMENT STATS
         (PAID ONLY)
      ------------------------- */
      const totalEnrollments = await Enrollment.countDocuments({
        paymentStatus: "paid",
      });

      /* ------------------------
         TOTAL REVENUE
      ------------------------- */
      const revenueData = await Enrollment.aggregate([
        {
          $match: { paymentStatus: "paid" },
        },
        {
          $group: {
            _id: null,
            totalRevenue: { $sum: "$amountPaid" },
          },
        },
      ]);

      const totalRevenue = revenueData[0]?.totalRevenue || 0;

      /* ------------------------
         INSTRUCTOR ANALYTICS
      ------------------------- */
      const instructorStats = await Course.aggregate([
        {
          $lookup: {
            from: "enrollments",
            localField: "_id",
            foreignField: "course",
            as: "enrollments",
          },
        },
        {
          $unwind: {
            path: "$enrollments",
            preserveNullAndEmptyArrays: true,
          },
        },
        {
          $match: {
            "enrollments.paymentStatus": "paid",
          },
        },
        {
          $group: {
            _id: "$instructor",
            coursesCreated: { $addToSet: "$_id" },
            studentsCount: { $sum: 1 },
            revenue: { $sum: "$enrollments.amountPaid" },
          },
        },
        {
          $project: {
            instructorId: "$_id",
            totalCourses: { $size: "$coursesCreated" },
            totalStudents: "$studentsCount",
            totalRevenue: "$revenue",
          },
        },
      ]);

      res.json({
        users: {
          totalUsers,
          totalStudents,
          totalInstructors,
        },
        courses: {
          totalCourses,
        },
        enrollments: {
          totalEnrollments,
        },
        revenue: {
          totalRevenue,
        },
        instructorStats,
      });
    } catch (error) {
      console.error("ADMIN DASHBOARD ERROR:", error);
      res.status(500).json({ message: "Server error" });
    }
  }
);

export default router;
