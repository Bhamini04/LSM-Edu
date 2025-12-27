import mongoose from "mongoose";

const EnrollmentSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
      required: true
    },

    paymentStatus: {
      type: String,
      enum: ["pending", "paid"],
      default: "pending"
    },

    amountPaid: {
      type: Number,
      default: 0
    },

    progress: {
      type: Number,
      default: 0
    },

    completed: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true }
);

// Prevent duplicate enrollment
EnrollmentSchema.index(
  { student: 1, course: 1 },
  { unique: true }
);

export default mongoose.model("Enrollment", EnrollmentSchema);
