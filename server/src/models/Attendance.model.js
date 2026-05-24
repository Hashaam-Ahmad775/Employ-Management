import mongoose from "mongoose";

const attendanceSchema = new mongoose.Schema(
  {
    employee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    date: {
      type: Date,
      required: true,
      index: true,
    },
    clockInTime: {
      type: Date,
      default: null,
    },
    clockOutTime: {
      type: Date,
      default: null,
    },
    totalHours: {
      type: Number,
      default: 0,
      min: 0,
    },
    status: {
      type: String,
      enum: ["Present", "Absent", "Late"],
      default: "Present",
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

attendanceSchema.index({ employee: 1, date: 1 }, { unique: true });

attendanceSchema.pre("save", function (next) {
  if (this.clockInTime && this.clockOutTime) {
    const diffMs = this.clockOutTime - this.clockInTime;
    this.totalHours = Number((diffMs / (1000 * 60 * 60)).toFixed(2));
  }

  next();
});

const Attendance = mongoose.model("Attendance", attendanceSchema);

export default Attendance;
