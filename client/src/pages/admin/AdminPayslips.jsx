import { useState } from "react";
import { Link } from "react-router-dom";
import Icon from "../../components/ui/Icon.jsx";
import Modal from "../../components/ui/Modal.jsx";
import PageHeader from "../../components/ui/PageHeader.jsx";
import { employeesSeed, payslipsSeed } from "../../data/mockData.js";
import { formatMoney } from "../../utils/format.js";

const AdminPayslips = () => {
  const [payslips, setPayslips] = useState(payslipsSeed);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    employeeId: employeesSeed[0]._id,
    month: "1",
    year: "2026",
    basicSalary: "5000",
    allowances: "0",
    deductions: "0",
  });

  const selectedEmployee =
    employeesSeed.find((employee) => employee._id === form.employeeId) || employeesSeed[0];

  const handleChange = (event) => {
    const { name, value } = event.target;
    const next = { ...form, [name]: value };

    if (name === "employeeId") {
      const employee = employeesSeed.find((item) => item._id === value);
      next.basicSalary = String(employee?.salary?.basic || 0);
      next.allowances = String(employee?.salary?.allowances || 0);
      next.deductions = String(employee?.salary?.deductions || 0);
    }

    setForm(next);
  };

  const handleGenerate = (event) => {
    event.preventDefault();

    const monthName = new Date(Number(form.year), Number(form.month) - 1).toLocaleString("en", {
      month: "long",
    });
    const basicSalary = Number(form.basicSalary || 0);
    const allowances = Number(form.allowances || 0);
    const deductions = Number(form.deductions || 0);

    setPayslips((current) => [
      {
        _id: `pay-${Date.now()}`,
        employee: selectedEmployee,
        period: `${monthName} ${form.year}`,
        basicSalary,
        allowances,
        deductions,
        netSalary: basicSalary + allowances - deductions,
      },
      ...current,
    ]);
    setModalOpen(false);
  };

  return (
    <>
      <PageHeader
        title="Payslips"
        subtitle="Generate and manage employee payslips"
        action={
          <button type="button" onClick={() => setModalOpen(true)} className="primary-btn">
            <Icon name="plus" className="h-5 w-5" />
            Generate Payslip
          </button>
        }
      />

      <div className="soft-table">
        <table>
          <thead>
            <tr>
              <th>Employee</th>
              <th>Period</th>
              <th>Basic Salary</th>
              <th>Net Salary</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {payslips.map((payslip) => (
              <tr key={payslip._id}>
                <td className="font-semibold text-slate-900">{payslip.employee.name}</td>
                <td>{payslip.period}</td>
                <td>{formatMoney(payslip.basicSalary)}</td>
                <td className="font-extrabold text-slate-950">{formatMoney(payslip.netSalary)}</td>
                <td>
                  <Link
                    to={`/payslip/${payslip._id}`}
                    state={{ payslip }}
                    className="inline-flex items-center gap-2 rounded-md bg-blue-50 px-3 py-2 text-xs font-bold text-blue-600 hover:bg-blue-100"
                  >
                    <Icon name="download" className="h-4 w-4" />
                    Download
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal
        title="Generate Monthly Payslip"
        open={modalOpen}
        onClose={() => setModalOpen(false)}
      >
        <form className="grid gap-5" onSubmit={handleGenerate}>
          <label>
            <span className="label">Employee</span>
            <select name="employeeId" value={form.employeeId} onChange={handleChange} className="field">
              {employeesSeed.map((employee) => (
                <option key={employee._id} value={employee._id}>
                  {employee.name} ({employee.designation})
                </option>
              ))}
            </select>
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <label>
              <span className="label">Month</span>
              <select name="month" value={form.month} onChange={handleChange} className="field">
                {Array.from({ length: 12 }, (_, index) => (
                  <option key={index + 1} value={index + 1}>
                    {index + 1}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <span className="label">Year</span>
              <input name="year" value={form.year} onChange={handleChange} className="field" />
            </label>
          </div>

          <label>
            <span className="label">Basic Salary</span>
            <input name="basicSalary" type="number" value={form.basicSalary} onChange={handleChange} className="field" />
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <label>
              <span className="label">Allowances</span>
              <input name="allowances" type="number" value={form.allowances} onChange={handleChange} className="field" />
            </label>
            <label>
              <span className="label">Deductions</span>
              <input name="deductions" type="number" value={form.deductions} onChange={handleChange} className="field" />
            </label>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="secondary-btn">
              Cancel
            </button>
            <button className="primary-btn">Generate</button>
          </div>
        </form>
      </Modal>
    </>
  );
};

export default AdminPayslips;
