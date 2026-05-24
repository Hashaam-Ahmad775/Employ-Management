import { Link } from "react-router-dom";
import Icon from "../../components/ui/Icon.jsx";
import StatCard from "../../components/ui/StatCard.jsx";
import { demoUsers, leavesSeed, payslipsSeed } from "../../data/mockData.js";
import useAuth from "../../hooks/useAuth.js";
import { formatMoney } from "../../utils/format.js";

const EmployeeDashboard = () => {
  const { user } = useAuth();
  const profile = { ...demoUsers.Employee, ...user };
  const pendingLeaves = leavesSeed.filter((leave) => leave.status === "Pending").length;

  return (
    <>
      <div className="mb-9">
        <h1 className="text-[26px] font-bold tracking-tight text-slate-950">
          Welcome, {profile.name?.split(" ")[0] || "John"}!
        </h1>
        <p className="mt-1 text-[15px] text-slate-500">
          {profile.designation} - {profile.department}
        </p>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <StatCard label="Days Present" value="1" icon="calendar" />
        <StatCard label="Pending Leaves" value={pendingLeaves} icon="file" />
        <StatCard
          label="Latest Payslip"
          value={formatMoney(payslipsSeed[0].netSalary)}
          icon="dollar"
        />
      </div>

      <div className="mt-9 flex flex-wrap gap-4">
        <Link to="/employee/attendance" className="primary-btn">
          Mark Attendance
          <Icon name="arrowRight" className="h-5 w-5" />
        </Link>
        <Link to="/employee/leaves" className="secondary-btn">
          Apply for Leave
        </Link>
      </div>
    </>
  );
};

export default EmployeeDashboard;
