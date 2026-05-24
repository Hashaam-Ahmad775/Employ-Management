import User from "../../models/User.model.js";
import ApiError from "../../utils/apiError.js";
import asyncHandler from "../../utils/asyncHandler.js";

export const getEmployees = asyncHandler(async (req, res) => {
  const employees = await User.find({ role: "Employee" })
    .select("-password")
    .sort({ createdAt: -1 });

  res.json({
    success: true,
    count: employees.length,
    data: employees,
  });
});

export const createEmployee = asyncHandler(async (req, res) => {
  const employee = await User.create({
    ...req.body,
    role: "Employee",
  });
  const safeEmployee = employee.toObject();
  delete safeEmployee.password;

  res.status(201).json({
    success: true,
    data: safeEmployee,
  });
});

export const updateEmployee = asyncHandler(async (req, res) => {
  const employee = await User.findById(req.params.id);

  if (!employee || employee.role !== "Employee") {
    throw new ApiError(404, "Employee not found");
  }

  const protectedFields = ["password", "role"];
  protectedFields.forEach((field) => delete req.body[field]);

  Object.assign(employee, req.body);
  await employee.save();

  res.json({
    success: true,
    data: employee,
  });
});

export const deleteEmployee = asyncHandler(async (req, res) => {
  const employee = await User.findById(req.params.id);

  if (!employee || employee.role !== "Employee") {
    throw new ApiError(404, "Employee not found");
  }

  employee.isActive = false;
  await employee.save();

  res.json({
    success: true,
    message: "Employee deactivated successfully",
  });
});
