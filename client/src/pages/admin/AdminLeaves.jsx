import { useEffect, useState } from "react";
import api from "../../api/axios.js";
import Badge from "../../components/ui/Badge.jsx";
import PageHeader from "../../components/ui/PageHeader.jsx";
import { leavesSeed } from "../../data/mockData.js";
import { formatShortDate } from "../../utils/format.js";

const statusTone = {
  Approved: "approved",
  Pending: "pending",
  Rejected: "rejected",
};

const AdminLeaves = () => {
  const [leaves, setLeaves] = useState(leavesSeed);

  const loadLeaves = async () => {
    const { data } = await api.get("/admin/leaves");
    if (data?.data?.length) {
      setLeaves(data.data);
    }
  };

  useEffect(() => {
    loadLeaves().catch(() => {});
  }, []);

  const reviewLeave = async (leaveId, status) => {
    setLeaves((current) =>
      current.map((leave) => (leave._id === leaveId ? { ...leave, status } : leave))
    );
    await api.put(`/admin/leaves/${leaveId}`, { status }).catch(() => {});
  };

  return (
    <>
      <PageHeader title="Leave Management" subtitle="Manage leave applications" />

      <div className="soft-table">
        <table>
          <thead>
            <tr>
              <th>Employee</th>
              <th>Type</th>
              <th>Dates</th>
              <th>Reason</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {leaves.map((leave) => (
              <tr key={leave._id}>
                <td className="font-semibold text-slate-900">{leave.employee?.name || "John Doe"}</td>
                <td>
                  <Badge>{leave.leaveType}</Badge>
                </td>
                <td>
                  {formatShortDate(leave.startDate)} - {formatShortDate(leave.endDate)}
                </td>
                <td>{leave.reason || "just a casual leave"}</td>
                <td>
                  <Badge tone={statusTone[leave.status]}>{leave.status}</Badge>
                </td>
                <td>
                  {leave.status === "Pending" ? (
                    <div className="flex gap-2">
                      <button
                        onClick={() => reviewLeave(leave._id, "Approved")}
                        className="rounded-md bg-emerald-600 px-3 py-2 text-xs font-bold text-white"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => reviewLeave(leave._id, "Rejected")}
                        className="rounded-md bg-red-600 px-3 py-2 text-xs font-bold text-white"
                      >
                        Reject
                      </button>
                    </div>
                  ) : null}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default AdminLeaves;
