import asyncHandler from "../../utils/asyncHandler.js";

export const getMySalary = asyncHandler(async (req, res) => {
  res.json({
    success: true,
    data: {
      salary: req.user.salary,
      designation: req.user.designation,
      department: req.user.department,
      joiningDate: req.user.joiningDate,
    },
  });
});
