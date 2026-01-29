// models/Attendance.js
import mongoose from "mongoose";

const sessionSchema = new mongoose.Schema({
  inTime: Date,
  outTime: Date,
});

const recordSchema = new mongoose.Schema({
  date: { type: String, required: true },
  sessions: [sessionSchema],
  totalWorkMinutes: { type: Number, default: 0 },
  status: {
    type: String,
    enum: ["pending", "approved", "rejected"],
    default: "pending",
  },
});

const attendanceSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    records: [recordSchema],
  },
  { timestamps: true },
);

export default mongoose.model("Attendance", attendanceSchema);
