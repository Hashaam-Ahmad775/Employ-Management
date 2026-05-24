import { useEffect, useState } from "react";
import api from "../../api/axios.js";
import Badge from "../../components/ui/Badge.jsx";
import PageHeader from "../../components/ui/PageHeader.jsx";
import { attendanceSeed } from "../../data/mockData.js";
import { formatShortDate, formatTime } from "../../utils/format.js";

const AdminAttendance = () => {
  const [records, setRecords] = useState(attendanceSeed);

  useEffect(() => {
    api
      .get("/admin/attendance")
      .then(({ data }) => {
        if (data?.data?.length) setRecords(data.data);
      })
      .catch(() => {});
  }, []);

  return (
    <>
      <PageHeader title="Attendance" subtitle="Monitor daily check-ins across the team" />

      <div className="soft-table">
        <table>
          <thead>
            <tr>
              <th>Employee</th>
              <th>Date</th>
              <th>Check In</th>
              <th>Check Out</th>
              <th>Hours</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {records.map((record) => (
              <tr key={record._id}>
                <td className="font-semibold text-slate-900">{record.employee?.name}</td>
                <td>{formatShortDate(record.date)}</td>
                <td>{formatTime(record.clockInTime)}</td>
                <td>{formatTime(record.clockOutTime)}</td>
                <td>{record.totalHours || "5h 27m"}</td>
                <td>
                  <Badge tone={record.status === "Late" ? "pending" : "approved"}>
                    {record.status}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default AdminAttendance;
