import { Navigate, Route, Routes } from "react-router-dom";
import AppLayout from "./components/layout/AppLayout.jsx";
import ProtectedRoute from "./components/routing/ProtectedRoute.jsx";
import AdminAttendance from "./pages/admin/AdminAttendance.jsx";
import AdminDashboard from "./pages/admin/AdminDashboard.jsx";
import AdminEmployees from "./pages/admin/AdminEmployees.jsx";
import AdminLeaves from "./pages/admin/AdminLeaves.jsx";
import EmployeeAttendance from "./pages/employee/EmployeeAttendance.jsx";
import EmployeeDashboard from "./pages/employee/EmployeeDashboard.jsx";
import EmployeeLeaves from "./pages/employee/EmployeeLeaves.jsx";
import EmployeePayslips from "./pages/employee/EmployeePayslips.jsx";
import Login from "./pages/Login.jsx";
import AdminPayslips from "./pages/admin/AdminPayslips.jsx";
import AdminSettings from "./pages/admin/AdminSettings.jsx";
import EmployeeSettings from "./pages/employee/EmployeeSettings.jsx";
import PayslipPrint from "./pages/PayslipPrint.jsx";

const App = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/login/:role" element={<Login />} />

      <Route element={<ProtectedRoute allowedRoles={["Admin"]} />}>
        <Route element={<AppLayout />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/employees" element={<AdminEmployees />} />
          <Route path="/admin/leaves" element={<AdminLeaves />} />
          <Route path="/admin/attendance" element={<AdminAttendance />} />
          <Route path="/admin/payslips" element={<AdminPayslips />} />
          <Route path="/admin/settings" element={<AdminSettings />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute allowedRoles={["Employee"]} />}>
        <Route element={<AppLayout />}>
          <Route path="/employee" element={<EmployeeDashboard />} />
          <Route path="/employee/attendance" element={<EmployeeAttendance />} />
          <Route path="/employee/leaves" element={<EmployeeLeaves />} />
          <Route path="/employee/payslips" element={<EmployeePayslips />} />
          <Route path="/employee/salary" element={<EmployeePayslips />} />
          <Route path="/employee/settings" element={<EmployeeSettings />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute allowedRoles={["Admin", "Employee"]} />}>
        <Route path="/payslip/:id" element={<PayslipPrint />} />
      </Route>

      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
};

export default App;
