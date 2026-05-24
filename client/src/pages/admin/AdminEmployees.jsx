import { useEffect, useMemo, useState } from "react";
import api from "../../api/axios.js";
import Icon from "../../components/ui/Icon.jsx";
import Modal from "../../components/ui/Modal.jsx";
import PageHeader from "../../components/ui/PageHeader.jsx";
import { departments, employeesSeed, getInitials } from "../../data/mockData.js";

const emptyForm = {
  name: "",
  email: "",
  password: "",
  department: "Engineering",
  designation: "",
  joiningDate: "",
  salary: { basic: "", allowances: "", deductions: "" },
};

const AdminEmployees = () => {
  const [employees, setEmployees] = useState(employeesSeed);
  const [form, setForm] = useState(emptyForm);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All Departments");
  const [modalOpen, setModalOpen] = useState(false);
  const [error, setError] = useState("");

  const loadEmployees = async () => {
    const { data } = await api.get("/admin/employees");
    if (data?.data?.length) {
      setEmployees(data.data);
    }
  };

  useEffect(() => {
    loadEmployees().catch(() => {});
  }, []);

  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) => {
      const matchesSearch = [employee.name, employee.email, employee.designation]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchesDepartment =
        department === "All Departments" || employee.department === department;

      return matchesSearch && matchesDepartment;
    });
  }, [department, employees, search]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    if (name.startsWith("salary.")) {
      const salaryKey = name.split(".")[1];
      setForm((current) => ({
        ...current,
        salary: { ...current.salary, [salaryKey]: value },
      }));
      return;
    }

    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    const payload = {
      ...form,
      salary: {
        basic: Number(form.salary.basic),
        allowances: Number(form.salary.allowances || 0),
        deductions: Number(form.salary.deductions || 0),
      },
    };

    try {
      const { data } = await api.post("/admin/employees", payload);
      setEmployees((current) => [data.data, ...current]);
    } catch (err) {
      if (err.response) {
        setError(err.response?.data?.message || "Unable to create employee");
        return;
      }

      setEmployees((current) => [
        {
          ...payload,
          _id: `emp-${Date.now()}`,
          isActive: true,
          salary: {
            ...payload.salary,
            netSalary:
              payload.salary.basic + payload.salary.allowances - payload.salary.deductions,
          },
        },
        ...current,
      ]);
    }

    setForm(emptyForm);
    setModalOpen(false);
  };

  const deactivateEmployee = async (employeeId) => {
    setEmployees((current) =>
      current.map((employee) =>
        employee._id === employeeId ? { ...employee, isActive: false } : employee
      )
    );

    await api.delete(`/admin/employees/${employeeId}`).catch(() => {});
  };

  return (
    <>
      <PageHeader
        title="Employees"
        subtitle="Manage your team members"
        action={
          <button type="button" onClick={() => setModalOpen(true)} className="primary-btn">
            <Icon name="plus" className="h-5 w-5" />
            Add Employee
          </button>
        }
      />

      <div className="mb-7 grid gap-4 lg:grid-cols-[1fr_170px]">
        <label className="relative">
          <Icon name="search" className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search employees..."
            className="field h-12 pl-12"
          />
        </label>
        <select
          value={department}
          onChange={(event) => setDepartment(event.target.value)}
          className="field h-12"
        >
          {departments.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filteredEmployees.map((employee) => (
          <article key={employee._id} className="employee-card">
            <div className="employee-card-hero relative grid h-56 place-items-center">
              <div className="absolute left-4 top-4 flex gap-2">
                <span className="rounded-md bg-white px-3 py-2 text-xs font-extrabold text-slate-600 shadow">
                  {employee.department}
                </span>
                {!employee.isActive ? (
                  <span className="rounded-md bg-red-400 px-3 py-2 text-xs font-extrabold text-white">
                    DELETED
                  </span>
                ) : null}
              </div>
              <div className="grid h-24 w-24 place-items-center rounded-full bg-indigo-100/70 text-3xl font-bold tracking-[0.18em] text-indigo-400">
                {getInitials(employee.name)}
              </div>
            </div>
            <div className="flex items-end justify-between gap-4 p-6">
              <div>
                <h2 className="text-lg font-bold text-slate-950">{employee.name}</h2>
                <p className="text-sm text-slate-500">{employee.designation}</p>
              </div>
              {employee.isActive ? (
                <div className="flex gap-3">
                  <button className="grid h-10 w-10 place-items-center rounded-md bg-white text-slate-600 shadow-lg shadow-slate-200 hover:text-indigo-600">
                    <Icon name="edit" className="h-5 w-5" />
                  </button>
                  <button
                    onClick={() => deactivateEmployee(employee._id)}
                    className="grid h-10 w-10 place-items-center rounded-md bg-white text-slate-600 shadow-lg shadow-slate-200 hover:text-red-600"
                  >
                    <Icon name="trash" className="h-5 w-5" />
                  </button>
                </div>
              ) : null}
            </div>
          </article>
        ))}
      </div>

      <Modal
        title="Add Employee"
        subtitle="Create a new team member profile"
        open={modalOpen}
        onClose={() => setModalOpen(false)}
      >
        {error ? <p className="mb-4 rounded-md bg-red-50 p-3 text-sm text-red-700">{error}</p> : null}
        <form className="grid gap-4" onSubmit={handleSubmit}>
          <div className="grid gap-4 sm:grid-cols-2">
            <label>
              <span className="label">Name</span>
              <input name="name" value={form.name} onChange={handleChange} className="field" required />
            </label>
            <label>
              <span className="label">Email</span>
              <input name="email" type="email" value={form.email} onChange={handleChange} className="field" required />
            </label>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <label>
              <span className="label">Password</span>
              <input name="password" type="password" value={form.password} onChange={handleChange} className="field" required />
            </label>
            <label>
              <span className="label">Department</span>
              <select name="department" value={form.department} onChange={handleChange} className="field">
                {departments.slice(1).map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
          </div>
          <label>
            <span className="label">Designation</span>
            <input name="designation" value={form.designation} onChange={handleChange} className="field" required />
          </label>
          <label>
            <span className="label">Joining Date</span>
            <input name="joiningDate" type="date" value={form.joiningDate} onChange={handleChange} className="field" required />
          </label>
          <div className="grid gap-4 sm:grid-cols-3">
            <input name="salary.basic" type="number" value={form.salary.basic} onChange={handleChange} placeholder="Basic Salary" className="field" required />
            <input name="salary.allowances" type="number" value={form.salary.allowances} onChange={handleChange} placeholder="Allowances" className="field" />
            <input name="salary.deductions" type="number" value={form.salary.deductions} onChange={handleChange} placeholder="Deductions" className="field" />
          </div>
          <div className="mt-2 flex justify-end gap-3">
            <button type="button" onClick={() => setModalOpen(false)} className="secondary-btn">
              Cancel
            </button>
            <button className="primary-btn">Create Employee</button>
          </div>
        </form>
      </Modal>
    </>
  );
};

export default AdminEmployees;
