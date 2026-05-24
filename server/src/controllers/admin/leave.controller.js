import Leave from "../../models/Leave.model.js";
import User from "../../models/User.model.js";
import ApiError from "../../utils/apiError.js";
import asyncHandler from "../../utils/asyncHandler.js";

const balanceKeyByLeaveType = {
  Sick: "sick",
  Casual: "casual",
  Annual: "annual",
};

export const getAllLeaves = asyncHandler(async (req, res) => {
  const leaves = await Leave.find()
    .populate("employee", "name email department designation")
    .populate("reviewedBy", "name email")
    .sort({ createdAt: -1 });

  res.json({
    success: true,
    count: leaves.length,
    data: leaves,
  });
});

export const updateLeaveStatus = asyncHandler(async (req, res) => {
  const { status, adminComments } = req.body;

  if (!["Approved", "Rejected"].includes(status)) {
    throw new ApiError(400, "Status must be Approved or Rejected");
  }

  const leave = await Leave.findById(req.params.id);

  if (!leave) {
    throw new ApiError(404, "Leave request not found");
  }

  if (leave.status !== "Pending") {
    throw new ApiError(400, "Only pending leave requests can be reviewed");
  }

  if (status === "Approved") {
    const employee = await User.findById(leave.employee);
    const balanceKey = balanceKeyByLeaveType[leave.leaveType];

    if (!employee) {
      throw new ApiError(404, "Employee not found");
    }

    if (employee.leaveBalance[balanceKey] < leave.totalDays) {
      throw new ApiError(400, "Insufficient leave balance");
    }

    employee.leaveBalance[balanceKey] -= leave.totalDays;
    await employee.save();
  }

  leave.status = status;
  leave.adminComments = adminComments || "";
  leave.reviewedBy = req.user._id;
  leave.reviewedAt = new Date();

  await leave.save();

  res.json({
    success: true,
    data: leave,
  });
});
