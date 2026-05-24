import Attendance from "../../models/Attendance.model.js";
import ApiError from "../../utils/apiError.js";
import asyncHandler from "../../utils/asyncHandler.js";

const getToday = () => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return today;
};

const getAttendanceStatus = (clockInTime) => {
  const officeStart = new Date(clockInTime);
  officeStart.setHours(9, 30, 0, 0);

  return clockInTime > officeStart ? "Late" : "Present";
};

export const clockIn = asyncHandler(async (req, res) => {
  const today = getToday();
  const existingAttendance = await Attendance.findOne({
    employee: req.user._id,
    date: today,
  });

  if (existingAttendance) {
    throw new ApiError(400, "You have already clocked in today");
  }

  const clockInTime = new Date();

  const attendance = await Attendance.create({
    employee: req.user._id,
    date: today,
    clockInTime,
    status: getAttendanceStatus(clockInTime),
  });

  res.status(201).json({
    success: true,
    data: attendance,
  });
});

export const clockOut = asyncHandler(async (req, res) => {
  const today = getToday();
  const attendance = await Attendance.findOne({
    employee: req.user._id,
    date: today,
  });

  if (!attendance) {
    throw new ApiError(400, "Clock in before clocking out");
  }

  if (attendance.clockOutTime) {
    throw new ApiError(400, "You have already clocked out today");
  }

  attendance.clockOutTime = new Date();
  await attendance.save();

  res.json({
    success: true,
    data: attendance,
  });
});
