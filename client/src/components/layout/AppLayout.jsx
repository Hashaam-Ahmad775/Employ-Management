import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar.jsx";

const AppLayout = () => {
  return (
    <div className="dashboard-shell min-h-screen text-slate-900">
      <Sidebar />
      <main className="min-h-screen p-5 md:ml-[270px] md:p-9">
        <Outlet />
      </main>
    </div>
  );
};

export default AppLayout;
