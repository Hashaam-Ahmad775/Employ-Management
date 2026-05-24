import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const salarySchema = new mongoose.Schema(
  {
    basic: {
      type: Number,
      required: true,
      min: 0,
    },
    allowances: {
      type: Number,
      default: 0,
      min: 0,
    },
    deductions: {
      type: Number,
      default: 0,
      min: 0,
    },
    netSalary: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  { _id: false }
);

const leaveBalanceSchema = new mongoose.Schema(
  {
    sick: {
      type: Number,
      default: 10,
      min: 0,
    },
    casual: {
      type: Number,
      default: 10,
      min: 0,
    },
    annual: {
      type: Number,
      default: 20,
      min: 0,
    },
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: 2,
      maxlength: 80,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Please provide a valid email"],
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: 8,
      select: false,
    },
    role: {
      type: String,
      enum: ["Admin", "Employee"],
      default: "Employee",
      required: true,
    },
    department: {
      type: String,
      trim: true,
      required: function () {
        return this.role === "Employee";
      },
    },
    designation: {
      type: String,
      trim: true,
      required: function () {
        return this.role === "Employee";
      },
    },
    joiningDate: {
      type: Date,
      required: function () {
        return this.role === "Employee";
      },
    },
    salary: {
      type: salarySchema,
      required: function () {
        return this.role === "Employee";
      },
    },
    leaveBalance: {
      type: leaveBalanceSchema,
      default: () => ({}),
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

userSchema.pre("save", async function (next) {
  if (this.salary) {
    this.salary.netSalary =
      this.salary.basic + this.salary.allowances - this.salary.deductions;
  }

  if (!this.isModified("password")) {
    return next();
  }

  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);

  next();
});

userSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

const User = mongoose.model("User", userSchema);

export default User;
