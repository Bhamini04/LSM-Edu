import express from "express";
import Course from "../models/Course.js";
import Enrollment from "../models/Enrollment.js";
import { protect, authorizeRoles } from "../middleware/auth.middleware.js";

const router = express.Router();

/* ============================
   CREATE PAYMENT ORDER
   (Student only)
============================ */
router.post(
  "/create",
  protect,
  authorizeRoles("student"),
  async (req, res) => {
    try {
      const { courseId } = req.body;

      if (!courseId) {
        return res.status(400).json({ message: "Course ID is required" });
      }

      const course = await Course.findById(courseId);
      if (!course) {
        return res.status(404).json({ message: "Course not found" });
      }

      if (course.price === 0) {
        return res.status(400).json({
          message: "This course is free",
        });
      }

      // ❌ Prevent duplicate (paid OR pending)
      const existingEnrollment = await Enrollment.findOne({
        student: req.user.id,
        course: courseId,
        paymentStatus: { $in: ["pending", "paid"] }
      });

      if (existingEnrollment) {
        return res.status(400).json({
          message: "Already enrolled or payment pending",
        });
      }

      // ✅ Create pending enrollment
      const enrollment = await Enrollment.create({
        student: req.user.id,
        course: courseId,
        paymentStatus: "pending",
        amountPaid: course.price,
        progress: 0,
        completed: false,
      });

      res.json({
        enrollmentId: enrollment._id,
        amount: course.price,
        currency: "INR",
        message: "Payment initiated",
      });
    } catch (error) {
      console.error("PAYMENT CREATE ERROR:", error);
      res.status(500).json({ message: "Server error" });
    }
  }
);

/* ============================
   PAYMENT SUCCESS
   (Mock gateway callback)
============================ */

router.post(
  "/success",
  protect,
  authorizeRoles("student"),
  async (req, res) => {
    try {
      const { enrollmentId } = req.body;

      const enrollment = await Enrollment.findOneAndUpdate(
        { _id: enrollmentId, paymentStatus: "pending" },
        { paymentStatus: "paid" },
        { new: true }
      ).populate("course");

      if (!enrollment) {
        return res.status(400).json({
          message: "Invalid or already completed payment"
        });
      }

      // ✅ Instructor analytics
      await Course.findByIdAndUpdate(enrollment.course._id, {
        $inc: {
          totalStudents: 1,
          totalRevenue: enrollment.amountPaid
        }
      });

      res.json({
        message: "Payment successful",
        enrollment
      });
    } catch (error) {
      console.error("PAYMENT SUCCESS ERROR:", error);
      res.status(500).json({ message: "Server error" });
    }
  }
);

export default router;
