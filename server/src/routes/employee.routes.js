import express from "express";
import {
  clockIn,
  clockOut,
} from "../controllers/employee/attendance.controller.js";
import {
  applyLeave,
  getMyLeaves,
} from "../controllers/employee/leave.controller.js";
import { getMySalary } from "../controllers/employee/salary.controller.js";
import { protect } from "../middleware/auth.middleware.js";
import { authorizeRoles } from "../middleware/role.middleware.js";
import { validate } from "../middleware/validate.middleware.js";
import { applyLeaveValidator } from "../validators/leave.validator.js";

const router = express.Router();

router.use(protect);
router.use(authorizeRoles("Employee"));

router
  .route("/leaves")
  .post(applyLeaveValidator, validate, applyLeave)
  .get(getMyLeaves);

router.post("/attendance/clock-in", clockIn);
router.post("/attendance/clock-out", clockOut);

router.get("/salary", getMySalary);

export default router;
