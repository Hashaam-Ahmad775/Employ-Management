export const demoUsers = {
  Admin: {
    id: "demo-admin",
    name: "Admin",
    email: "admin@example.com",
    role: "Admin",
    designation: "Administrator",
    department: "Operations",
  },
  Employee: {
    id: "demo-employee",
    name: "John Doe",
    email: "john@example.com",
    role: "Employee",
    designation: "Sr Developer",
    department: "Engineering",
    leaveBalance: {
      sick: 10,
      casual: 9,
      annual: 20,
    },
    salary: {
      basic: 50000,
      allowances: 10000,
      deductions: 1000,
      netSalary: 59000,
    },
  },
};

export const employeesSeed = [
  {
    _id: "emp-1",
    name: "Avinash Kr",
    email: "avinash@example.com",
    department: "Marketing",
    designation: "Marketing Manager",
    joiningDate: "2024-08-12",
    isActive: true,
    salary: {
      basic: 5000,
      allowances: 0,
      deductions: 0,
      netSalary: 5000,
    },
  },
  {
    _id: "emp-2",
    name: "John Doe",
    email: "john@example.com",
    department: "Engineering",
    designation: "Sr Developer",
    joiningDate: "2023-02-18",
    isActive: true,
    salary: {
      basic: 50000,
      allowances: 10000,
      deductions: 1000,
      netSalary: 59000,
    },
  },
  {
    _id: "emp-3",
    name: "Avinash kr",
    email: "avinash.deleted@example.com",
    department: "Engineering",
    designation: "Sr Developer",
    joiningDate: "2024-01-09",
    isActive: false,
    salary: {
      basic: 50000,
      allowances: 0,
      deductions: 0,
      netSalary: 50000,
    },
  },
];

export const leavesSeed = [
  {
    _id: "leave-1",
    employee: employeesSeed[1],
    leaveType: "Casual",
    startDate: "2026-04-02",
    endDate: "2026-04-03",
    totalDays: 1,
    reason: "just a casual leave",
    status: "Approved",
  },
];

export const attendanceSeed = [
  {
    _id: "att-1",
    employee: employeesSeed[1],
    date: "2026-03-31",
    clockInTime: "2026-03-31T13:30:00",
    clockOutTime: null,
    totalHours: 5.45,
    status: "Late",
  },
];

export const payslipsSeed = [
  {
    _id: "pay-1",
    employee: employeesSeed[1],
    period: "March 2026",
    month: 3,
    year: 2026,
    basicSalary: 50000,
    allowances: 10000,
    deductions: 1000,
    netSalary: 59000,
  },
];

export const departments = ["All Departments", "Engineering", "Marketing", "Operations", "HR"];

export const getInitials = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
