import dotenv from "dotenv";
import connectDB from "../config/db.js";
import User from "../models/User.model.js";

dotenv.config();

const seedAdmin = async () => {
  await connectDB();

  const email = process.env.ADMIN_EMAIL || "admin@example.com";
  const existingAdmin = await User.findOne({ email });

  if (existingAdmin) {
    console.log(`Admin already exists: ${email}`);
    process.exit(0);
  }

  const admin = await User.create({
    name: process.env.ADMIN_NAME || "System Admin",
    email,
    password: process.env.ADMIN_PASSWORD || "Admin@12345",
    role: "Admin",
  });

  console.log(`Admin created: ${admin.email}`);
  process.exit(0);
};

seedAdmin().catch((error) => {
  console.error("Failed to seed admin:", error.message);
  process.exit(1);
});
