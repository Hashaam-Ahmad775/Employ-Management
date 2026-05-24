import { body } from "express-validator";

export const applyLeaveValidator = [
  body("leaveType")
    .isIn(["Sick", "Casual", "Annual"])
    .withMessage("Leave type must be Sick, Casual, or Annual"),
  body("startDate").isISO8601().withMessage("Valid start date is required"),
  body("endDate").isISO8601().withMessage("Valid end date is required"),
];

export const reviewLeaveValidator = [
  body("status")
    .isIn(["Approved", "Rejected"])
    .withMessage("Status must be Approved or Rejected"),
  body("adminComments").optional().isString(),
];
