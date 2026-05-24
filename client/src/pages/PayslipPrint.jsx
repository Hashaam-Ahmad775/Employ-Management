import { useLocation, useNavigate } from "react-router-dom";
import { payslipsSeed } from "../data/mockData.js";
import { formatMoney } from "../utils/format.js";

const PayslipPrint = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const payslip = state?.payslip || payslipsSeed[0];

  return (
    <main className="min-h-screen bg-white px-6 py-10 text-slate-950">
      <section className="mx-auto max-w-3xl">
        <div className="text-center">
          <h1 className="text-3xl font-extrabold">PAYSLIP</h1>
          <p className="mt-2 text-slate-500">{payslip.period}</p>
        </div>

        <div className="my-9 border-t border-slate-100" />

        <div className="grid gap-8 sm:grid-cols-2">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wide text-slate-400">
              Employee Name
            </p>
            <p className="mt-2 text-lg font-extrabold">{payslip.employee.name}</p>
          </div>
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wide text-slate-400">
              Position
            </p>
            <p className="mt-2 text-lg font-extrabold">{payslip.employee.designation}</p>
          </div>
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wide text-slate-400">
              Email
            </p>
            <p className="mt-2 text-lg font-extrabold">{payslip.employee.email}</p>
          </div>
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wide text-slate-400">
              Period
            </p>
            <p className="mt-2 text-lg font-extrabold">{payslip.period}</p>
          </div>
        </div>

        <div className="mt-10 overflow-hidden rounded-lg border border-slate-100">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs font-extrabold uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-4">Description</th>
                <th className="px-5 py-4 text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border-t border-slate-100 px-5 py-4">Basic Salary</td>
                <td className="border-t border-slate-100 px-5 py-4 text-right font-bold">
                  {formatMoney(payslip.basicSalary)}
                </td>
              </tr>
              <tr>
                <td className="border-t border-slate-100 px-5 py-4">Allowances</td>
                <td className="border-t border-slate-100 px-5 py-4 text-right font-bold">
                  +{formatMoney(payslip.allowances)}
                </td>
              </tr>
              <tr>
                <td className="border-t border-slate-100 px-5 py-4">Deductions</td>
                <td className="border-t border-slate-100 px-5 py-4 text-right font-bold">
                  -{formatMoney(payslip.deductions)}
                </td>
              </tr>
              <tr className="bg-slate-50">
                <td className="border-t border-slate-200 px-5 py-5 text-base font-extrabold">
                  Net Salary
                </td>
                <td className="border-t border-slate-200 px-5 py-5 text-right text-2xl font-extrabold">
                  {formatMoney(payslip.netSalary)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="no-print mt-10 flex justify-center gap-3">
          <button onClick={() => window.print()} className="primary-btn">
            Print Payslip
          </button>
          <button type="button" onClick={() => navigate(-1)} className="secondary-btn">
            Back
          </button>
        </div>
      </section>
    </main>
  );
};

export default PayslipPrint;
