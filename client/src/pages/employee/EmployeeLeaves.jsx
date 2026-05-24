import { useMemo, useState } from "react";
import api from "../../api/axios.js";
import Badge from "../../components/ui/Badge.jsx";
import Icon from "../../components/ui/Icon.jsx";
import Modal from "../../components/ui/Modal.jsx";
import PageHeader from "../../components/ui/PageHeader.jsx";
import StatCard from "../../components/ui/StatCard.jsx";
import { leavesSeed } from "../../data/mockData.js";
import { formatShortDate } from "../../utils/format.js";

const EmployeeLeaves = () => {
  const [leaves, setLeaves] = useState(leavesSeed);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    leaveType: "Sick",
    startDate: "",
    endDate: "",
    reason: "",
  });

  const summary = useMemo(
    () => ({
      Sick: leaves.filter((leave) => leave.leaveType === "Sick").length,
      Casual: leaves.filter((leave) => leave.leaveType === "Casual").length,
      Annual: leaves.filter((leave) => leave.leaveType === "Annual").length,
    }),
    [leaves]
  );

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const payload = {
      ...form,
      _id: `leave-${Date.now()}`,
      totalDays: 1,
      status: "Pending",
    };

    setLeaves((current) => [payload, ...current]);
    setForm({ leaveType: "Sick", startDate: "", endDate: "", reason: "" });
    setModalOpen(false);
    await api.post("/employee/leaves", form).catch(() => {});
  };

  return (
    <>
      <PageHeader
        title="Leave Management"
        subtitle="Your leave history and requests"
        action={
          <button type="button" onClick={() => setModalOpen(true)} className="primary-btn">
            <Icon name="plus" className="h-5 w-5" />
            Apply for Leave
          </button>
        }
      />

      <div className="grid gap-6 xl:grid-cols-3">
        <StatCard label="Sick Leave" value={summary.Sick} helper="taken" icon="thermometer" />
        <StatCard label="Casual Leave" value={summary.Casual} helper="taken" icon="umbrella" />
        <StatCard label="Annual Leave" value={summary.Annual} helper="taken" icon="umbrella" />
      </div>

      <div className="soft-table mt-9">
        <table>
          <thead>
            <tr>
              <th>Type</th>
              <th>Dates</th>
              <th>Reason</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {leaves.map((leave) => (
              <tr key={leave._id}>
                <td>
                  <Badge>{leave.leaveType}</Badge>
                </td>
                <td>
                  {formatShortDate(leave.startDate)} - {formatShortDate(leave.endDate)}
                </td>
                <td>{leave.reason || "just a casual leave"}</td>
                <td>
                  <Badge
                    tone={
                      leave.status === "Approved"
                        ? "approved"
                        : leave.status === "Rejected"
                          ? "rejected"
                          : "pending"
                    }
                  >
                    {leave.status}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal
        title="Apply for Leave"
        subtitle="Submit your leave request for approval"
        open={modalOpen}
        onClose={() => setModalOpen(false)}
      >
        <form className="grid gap-5" onSubmit={handleSubmit}>
          <label>
            <span className="label flex items-center gap-2">
              <Icon name="file" className="h-4 w-4 text-slate-400" />
              Leave Type
            </span>
            <select name="leaveType" value={form.leaveType} onChange={handleChange} className="field">
              <option value="Sick">Sick Leave</option>
              <option value="Casual">Casual Leave</option>
              <option value="Annual">Annual Leave</option>
            </select>
          </label>

          <div>
            <span className="label flex items-center gap-2">
              <Icon name="calendar" className="h-4 w-4 text-slate-400" />
              Duration
            </span>
            <div className="grid gap-4 sm:grid-cols-2">
              <label>
                <span className="mb-1 block text-xs font-semibold text-slate-400">From</span>
                <input name="startDate" type="date" value={form.startDate} onChange={handleChange} className="field" required />
              </label>
              <label>
                <span className="mb-1 block text-xs font-semibold text-slate-400">To</span>
                <input name="endDate" type="date" value={form.endDate} onChange={handleChange} className="field" required />
              </label>
            </div>
          </div>

          <label>
            <span className="label">Reason</span>
            <textarea
              name="reason"
              value={form.reason}
              onChange={handleChange}
              placeholder="Briefly describe why you need this leave..."
              className="field min-h-24"
            />
          </label>

          <div className="grid gap-3 pt-2 sm:grid-cols-2">
            <button type="button" onClick={() => setModalOpen(false)} className="secondary-btn">
              Cancel
            </button>
            <button className="primary-btn">
              <Icon name="send" className="h-5 w-5" />
              Submit
            </button>
          </div>
        </form>
      </Modal>
    </>
  );
};

export default EmployeeLeaves;
