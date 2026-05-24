import Leave from "../../models/Leave.model.js";
import asyncHandler from "../../utils/asyncHandler.js";

const calculateTotalDays = (startDate, endDate) => {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const diffMs = end.setHours(0, 0, 0, 0) - start.setHours(0, 0, 0, 0);

  return Math.floor(diffMs / (1000 * 60 * 60 * 24)) + 1;
};

export const applyLeave = asyncHandler(async (req, res) => {
  const { leaveType, startDate, endDate, reason } = req.body;
  const totalDays = calculateTotalDays(startDate, endDate);

  const leave = await Leave.create({
    employee: req.user._id,
    leaveType,
    startDate,
    endDate,
    totalDays,
    reason,
  });

  res.status(201).json({
    success: true,
    data: leave,
  });
});

export const getMyLeaves = asyncHandler(async (req, res) => {
  const leaves = await Leave.find({ employee: req.user._id }).sort({
    createdAt: -1,
  });

  res.json({
    success: true,
    count: leaves.length,
    data: leaves,
  });
});
