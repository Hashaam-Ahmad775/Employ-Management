import { useEffect, useState } from "react";
import api from "../../api/axios.js";
import StatCard from "../../components/ui/StatCard.jsx";
import PageHeader from "../../components/ui/PageHeader.jsx";
import { attendanceSeed, employeesSeed, leavesSeed } from "../../data/mockData.js";

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    employees: employeesSeed.filter((employee) => employee.isActive).length,
    departments: 10,
    attendance: attendanceSeed.length,
    pendingLeaves: leavesSeed.filter((leave) => leave.status === "Pending").length,
  });

  useEffect(() => {
    const loadStats = async () => {
      const [employees, leaves, attendance] = await Promise.all([
        api.get("/admin/employees"),
        api.get("/admin/leaves"),
        api.get("/admin/attendance"),
      ]);

      setStats({
        employees: employees.data.count,
        departments: 10,
        attendance: attendance.data.count,
        pendingLeaves: leaves.data.data.filter((leave) => leave.status === "Pending").length,
      });
    };

    loadStats().catch(() => {});
  }, []);

  return (
    <>
      <PageHeader
        title="Dashboard"
        subtitle="Welcome back, Admin — here's your overview"
      />
      <div className="grid gap-6 xl:grid-cols-4">
        <StatCard label="Total Employees" value={stats.employees} icon="employees" />
        <StatCard label="Departments" value={stats.departments} icon="building" />
        <StatCard label="Today's Attendance" value={stats.attendance} icon="calendar" />
        <StatCard label="Pending Leaves" value={stats.pendingLeaves} icon="file" />
      </div>
    </>
  );
};

export default AdminDashboard;
