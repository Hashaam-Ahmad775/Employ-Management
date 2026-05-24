import { NavLink, useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth.js";
import { getInitials } from "../../data/mockData.js";
import Icon from "../ui/Icon.jsx";

const adminLinks = [
  { to: "/admin", label: "Dashboard", icon: "grid" },
  { to: "/admin/employees", label: "Employees", icon: "employees" },
  { to: "/admin/leaves", label: "Leave", icon: "file" },
  { to: "/admin/payslips", label: "Payslips", icon: "dollar" },
  { to: "/admin/settings", label: "Settings", icon: "settings" },
];

const employeeLinks = [
  { to: "/employee", label: "Dashboard", icon: "grid" },
  { to: "/employee/attendance", label: "Attendance", icon: "calendar" },
  { to: "/employee/leaves", label: "Leave", icon: "file" },
  { to: "/employee/payslips", label: "Payslips", icon: "dollar" },
  { to: "/employee/settings", label: "Settings", icon: "settings" },
];

const linkClasses = ({ isActive }) =>
  [
    "nav-link",
    isActive ? "nav-link-active" : "",
  ].join(" ");

const Sidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const links = user?.role === "Admin" ? adminLinks : employeeLinks;

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <aside className="sidebar border-b border-slate-800 text-white md:fixed md:inset-y-0 md:left-0 md:w-[270px] md:border-b-0 md:border-r md:border-white/5">
      <div className="flex h-full flex-col p-5">
        <div className="flex items-center gap-3 pb-7">
          <Icon name="user" className="h-8 w-8 text-white" />
          <div>
            <p className="text-base font-extrabold">Employee MS</p>
            <p className="text-xs text-slate-400">Management System</p>
          </div>
        </div>

        <div className="sidebar-card mb-7 flex items-center gap-3 p-3">
          <span className="grid h-12 w-12 place-items-center rounded-md bg-white/5 text-sm font-bold text-slate-300">
            {getInitials(user?.name)}
          </span>
          <div>
            <p className="font-bold text-white">{user?.name}</p>
            <p className="text-xs text-slate-400">
              {user?.role === "Admin" ? "Administrator" : "Employee"}
            </p>
          </div>
        </div>

        <p className="mb-3 px-1 text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
          Navigation
        </p>

        <nav className="flex gap-2 overflow-x-auto md:flex-col md:overflow-visible">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end className={linkClasses}>
              <Icon name={link.icon} className="h-5 w-5 text-current" />
              <span className="whitespace-nowrap">{link.label}</span>
              <span className="ml-auto text-lg leading-none text-indigo-300">›</span>
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          onClick={handleLogout}
          className="mt-5 flex items-center gap-3 border-t border-white/5 pt-5 text-left text-sm font-bold text-slate-300 hover:text-white md:mt-auto"
        >
          <Icon name="logout" className="h-5 w-5" />
          Log out
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
