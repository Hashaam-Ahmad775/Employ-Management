import { useState } from "react";
import api from "../../api/axios.js";
import Badge from "../../components/ui/Badge.jsx";
import Icon from "../../components/ui/Icon.jsx";
import PageHeader from "../../components/ui/PageHeader.jsx";
import StatCard from "../../components/ui/StatCard.jsx";
import { attendanceSeed } from "../../data/mockData.js";
import { formatShortDate, formatTime } from "../../utils/format.js";

const EmployeeAttendance = () => {
  const [records, setRecords] = useState(attendanceSeed);
  const [checkedIn, setCheckedIn] = useState(true);

  const submitAttendance = async () => {
    const endpoint = checkedIn ? "clock-out" : "clock-in";
    setCheckedIn((current) => !current);
    await api.post(`/employee/attendance/${endpoint}`).catch(() => {});
  };

  return (
    <>
      <PageHeader title="Attendance" subtitle="Track your work hours and daily check-ins" />

      <div className="grid gap-6 xl:grid-cols-3">
        <StatCard label="Days Present" value="1" icon="calendar" />
        <StatCard label="Late Arrivals" value="1" icon="alert" />
        <StatCard label="Avg. Work Hrs" value="8.5 Hrs" icon="clock" />
      </div>

      <section className="soft-table mt-9">
        <div className="px-7 py-6">
          <h2 className="text-lg font-bold text-slate-950">Recent Activity</h2>
        </div>
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Check In</th>
              <th>Check Out</th>
              <th>Working Hours</th>
              <th>Day Type</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {records.map((record) => (
              <tr key={record._id}>
                <td className="font-bold text-slate-900">{formatShortDate(record.date)}</td>
                <td>{formatTime(record.clockInTime)}</td>
                <td>{formatTime(record.clockOutTime)}</td>
                <td className="font-semibold">5h 27m (ongoing)</td>
                <td>
                  <Badge tone="progress">In Progress</Badge>
                </td>
                <td>
                  <Badge tone="pending">{record.status}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <button
        type="button"
        onClick={submitAttendance}
        className="fixed bottom-5 right-5 z-20 flex min-w-52 items-center gap-5 rounded-xl bg-slate-900 px-7 py-5 text-left text-white shadow-2xl shadow-slate-900/25"
      >
        <Icon name="logout" className="h-7 w-7" />
        <span>
          <span className="block text-lg font-extrabold">
            {checkedIn ? "Clock Out" : "Clock In"}
          </span>
          <span className="text-xs text-slate-300">
            {checkedIn ? "Click to end your shift" : "Click to start your shift"}
          </span>
        </span>
      </button>
    </>
  );
};

export default EmployeeAttendance;
