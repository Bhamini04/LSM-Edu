import express from "express";
import Enrollment from "../models/Enrollment.js";
import Course from "../models/Course.js";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

/* =========================
   ENROLL IN A COURSE
========================= */
router.post("/", protect, async (req, res) => {
  try {
    const { courseId } = req.body;

    if (!courseId) {
      return res.status(400).json({ message: "Course ID is required" });
    }

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    // Prevent duplicate enrollment
    const existing = await Enrollment.findOne({
      student: req.user.id,
      course: courseId,
    });

    if (existing) {
      return res.status(400).json({
        message: "Already enrolled in this course",
      });
    }

    const enrollment = await Enrollment.create({
      student: req.user.id,
      course: courseId,
      paymentStatus: course.price > 0 ? "pending" : "paid",
      amountPaid: course.price > 0 ? course.price : 0,
      progress: 0,
      completed: false,
    });

    res.status(201).json(enrollment);
  } catch (error) {
    console.error("ENROLL ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
});

/* =========================
   GET MY ENROLLMENTS
========================= */
router.get("/my", protect, async (req, res) => {
  try {
    const enrollments = await Enrollment.find({
      student: req.user.id,
      paymentStatus: "paid",
    }).populate("course");

    res.json(enrollments);
  } catch (error) {
    console.error("GET ENROLLMENTS ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
});

/* =========================
   MARK COURSE COMPLETE
========================= */
router.post("/complete/:id", protect, async (req, res) => {
  try {
    const enrollment = await Enrollment.findById(req.params.id).populate(
      "course"
    );

    if (!enrollment) {
      return res.status(404).json({ message: "Enrollment not found" });
    }

    if (String(enrollment.student) !== req.user.id) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    if (enrollment.paymentStatus !== "paid") {
      return res.status(400).json({
        message: "Complete payment before completing the course",
      });
    }

    enrollment.completed = true;
    enrollment.progress = 100;
    await enrollment.save();

    res.json({
      message: "Course completed successfully",
      certificate: {
        student: req.user.name,
        course: enrollment.course.title,
        completedAt: new Date(),
      },
    });
  } catch (error) {
    console.error("COMPLETE COURSE ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
