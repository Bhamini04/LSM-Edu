import mongoose from "mongoose";

const CourseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      required: true
    },

    price: {
      type: Number,
      required: true,
      min: 0
    },

    instructor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    isPublished: {
      type: Boolean,
      default: true
    },

    totalStudents: {
      type: Number,
      default: 0
    },

    totalRevenue: {
      type: Number,
      default: 0
    }
  },
  { timestamps: true }
);

export default mongoose.model("Course", CourseSchema);
