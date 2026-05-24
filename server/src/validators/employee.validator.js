import { body } from "express-validator";

export const createEmployeeValidator = [
  body("name").trim().isLength({ min: 2 }).withMessage("Name is required"),
  body("email").isEmail().withMessage("Valid email is required"),
  body("password")
    .isLength({ min: 8 })
    .withMessage("Password must be at least 8 characters"),
  body("department").trim().notEmpty().withMessage("Department is required"),
  body("designation").trim().notEmpty().withMessage("Designation is required"),
  body("joiningDate").isISO8601().withMessage("Valid joining date is required"),
  body("salary.basic")
    .isFloat({ min: 0 })
    .withMessage("Basic salary must be a positive number"),
];

export const updateEmployeeValidator = [
  body("email").optional().isEmail().withMessage("Valid email is required"),
  body("salary.basic")
    .optional()
    .isFloat({ min: 0 })
    .withMessage("Basic salary must be a positive number"),
];
