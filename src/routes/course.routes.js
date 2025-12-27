import express from "express";
import Course from "../models/Course.js";
import { protect, authorizeRoles } from "../middleware/auth.middleware.js";

const router = express.Router();

/* CREATE COURSE (Instructor/Admin) */
router.post(
  "/",
  protect,
  authorizeRoles("instructor", "admin"),
  async (req, res) => {
    try {
      const course = await Course.create({
        ...req.body,
        instructor: req.user.id
      });
      res.status(201).json(course);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
);

/* GET ALL COURSES (Public) */
router.get("/", async (req, res) => {
  try {
    const courses = await Course.find({ isPublished: true })
      .populate("instructor", "name email");
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/* GET SINGLE COURSE */
router.get("/:id", async (req, res) => {
  try {
    const course = await Course.findById(req.params.id)
      .populate("instructor", "name email");

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    res.json(course);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
