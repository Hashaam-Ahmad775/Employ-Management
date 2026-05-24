import express from "express";
import {
  createEmployee,
  deleteEmployee,
  getEmployees,
  updateEmployee,
} from "../controllers/admin/employee.controller.js";
import { getAllAttendance } from "../controllers/admin/attendance.controller.js";
import {
  getAllLeaves,
  updateLeaveStatus,
} from "../controllers/admin/leave.controller.js";
import { protect } from "../middleware/auth.middleware.js";
import { authorizeRoles } from "../middleware/role.middleware.js";
import { validate } from "../middleware/validate.middleware.js";
import {
  createEmployeeValidator,
  updateEmployeeValidator,
} from "../validators/employee.validator.js";
import { reviewLeaveValidator } from "../validators/leave.validator.js";

const router = express.Router();

router.use(protect);
router.use(authorizeRoles("Admin"));

router
  .route("/employees")
  .get(getEmployees)
  .post(createEmployeeValidator, validate, createEmployee);

router
  .route("/employees/:id")
  .put(updateEmployeeValidator, validate, updateEmployee)
  .delete(deleteEmployee);

router.get("/leaves", getAllLeaves);
router.put("/leaves/:id", reviewLeaveValidator, validate, updateLeaveStatus);

router.get("/attendance", getAllAttendance);

export default router;
