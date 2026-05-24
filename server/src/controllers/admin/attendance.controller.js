import Attendance from "../../models/Attendance.model.js";
import asyncHandler from "../../utils/asyncHandler.js";

export const getAllAttendance = asyncHandler(async (req, res) => {
  const attendance = await Attendance.find()
    .populate("employee", "name email department designation")
    .sort({ date: -1 });

  res.json({
    success: true,
    count: attendance.length,
    data: attendance,
  });
});
