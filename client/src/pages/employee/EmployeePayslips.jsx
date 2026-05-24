import { Link } from "react-router-dom";
import Icon from "../../components/ui/Icon.jsx";
import PageHeader from "../../components/ui/PageHeader.jsx";
import { payslipsSeed } from "../../data/mockData.js";
import { formatMoney } from "../../utils/format.js";

const EmployeePayslips = () => {
  return (
    <>
      <PageHeader title="Payslips" subtitle="Your payslip history" />

      <div className="soft-table">
        <table>
          <thead>
            <tr>
              <th>Period</th>
              <th>Basic Salary</th>
              <th>Net Salary</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {payslipsSeed.map((payslip) => (
              <tr key={payslip._id}>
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
    </>
  );
};

export default EmployeePayslips;
