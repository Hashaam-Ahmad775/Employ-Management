import { useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import useAuth from "../hooks/useAuth.js";
import Icon from "../components/ui/Icon.jsx";

const PortalShell = ({ children }) => (
  <main className="grid min-h-screen bg-white lg:grid-cols-2">
    <section className="auth-left flex min-h-[42vh] items-center px-8 py-14 text-white lg:min-h-screen lg:px-[10.5%]">
      <div className="max-w-xl">
        <h1 className="text-5xl font-extrabold leading-tight tracking-tight md:text-[52px]">
          Employee
          <br />
          Management System
        </h1>
        <p className="mt-9 max-w-xl text-xl font-medium leading-relaxed text-indigo-100/70">
          Streamline your workforce operations, track attendance, manage payroll,
          and empower your team securely.
        </p>
      </div>
    </section>
    <section className="flex min-h-[58vh] items-center justify-center px-6 py-12 lg:min-h-screen">
      <div className="w-full max-w-[470px]">{children}</div>
    </section>
  </main>
);

const PortalChoice = () => (
  <PortalShell>
    <h2 className="text-3xl font-extrabold tracking-tight text-slate-950">Welcome Back</h2>
    <p className="mt-4 text-base text-slate-500">
      Select your portal to securely access the system.
    </p>

    <div className="mt-11 space-y-5">
      {[
        ["Admin Portal", "/login/admin"],
        ["Employee Portal", "/login/employee"],
      ].map(([label, to]) => (
        <Link
          key={to}
          to={to}
          className="group flex h-[84px] items-center justify-between rounded-md border border-slate-200 bg-slate-50/50 px-7 text-lg font-semibold text-slate-800 shadow-sm transition hover:border-indigo-300 hover:bg-indigo-50/50 hover:text-indigo-600"
        >
          {label}
          <Icon name="arrowRight" className="h-5 w-5 text-slate-400 transition group-hover:text-indigo-600" />
        </Link>
      ))}
    </div>

    <p className="mt-14 text-sm font-medium text-slate-400">© 2026 Hashaam. All rights reserved.</p>
  </PortalShell>
);

const Login = () => {
  const navigate = useNavigate();
  const { role } = useParams();
  const { login, user, loading } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const portalRole = role === "admin" ? "Admin" : "Employee";

  if (!role) {
    return <PortalChoice />;
  }

  if (!loading && user) {
    return <Navigate to={user.role === "Admin" ? "/admin" : "/employee"} replace />;
  }

  const handleChange = (event) => {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const loggedInUser = await login(form, portalRole);
      navigate(loggedInUser.role === "Admin" ? "/admin" : "/employee");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to sign in");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PortalShell>
      <Link
        to="/login"
        className="mb-12 inline-flex items-center gap-3 text-sm font-semibold text-slate-400 hover:text-slate-700"
      >
        <Icon name="arrowLeft" className="h-4 w-4" />
        Back to portals
      </Link>

      <section>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-950">
          {portalRole} Portal
        </h1>
        <p className="mt-3 text-base font-medium text-slate-500">
          {portalRole === "Admin"
            ? "Sign in to manage the organization"
            : "Sign in to access your account"}
        </p>

        {error ? (
          <div className="mt-5 rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-700">
            {error}
          </div>
        ) : null}

        <form className="mt-9 space-y-6" onSubmit={handleSubmit}>
          <label className="block">
            <span className="label">Email address</span>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="john@example.com"
              className="field"
              required
            />
          </label>

          <label className="block">
            <span className="label">Password</span>
            <div className="relative">
              <input
                name="password"
                type="password"
                value={form.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="field pr-12"
                required
              />
              <Icon name="eye" className="absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            </div>
          </label>

          <button
            type="submit"
            disabled={submitting}
            className="primary-btn h-[54px] w-full"
          >
            {submitting ? "Signing in..." : "Sign in"}
          </button>
        </form>
      </section>
    </PortalShell>
  );
};

export default Login;
