import { useState } from "react";
import Icon from "../../components/ui/Icon.jsx";
import Modal from "../../components/ui/Modal.jsx";
import PageHeader from "../../components/ui/PageHeader.jsx";
import { demoUsers } from "../../data/mockData.js";
import useAuth from "../../hooks/useAuth.js";

const EmployeeSettings = () => {
  const { user } = useAuth();
  const profile = { ...demoUsers.Employee, ...user };
  const [bio, setBio] = useState("Hi, This is just a test bio");
  const [passwordOpen, setPasswordOpen] = useState(false);

  return (
    <>
      <PageHeader title="Settings" subtitle="Manage your account and preferences" />

      <section className="rounded-lg border border-slate-100 bg-white p-7 shadow-[0_18px_45px_rgba(15,23,42,0.035)]">
        <div className="mb-10 flex items-center gap-3">
          <Icon name="user" className="h-5 w-5 text-slate-400" />
          <h2 className="text-lg font-bold text-slate-950">Public Profile</h2>
        </div>

        <div className="grid gap-6">
          <div className="grid gap-5 lg:grid-cols-2">
            <label>
              <span className="label">Name</span>
              <input className="field bg-slate-50" value={profile.name} readOnly />
            </label>
            <label>
              <span className="label">Email</span>
              <input className="field bg-slate-50" value={profile.email} readOnly />
            </label>
          </div>
          <label>
            <span className="label">Position</span>
            <input className="field bg-slate-50" value={profile.designation} readOnly />
          </label>
          <label>
            <span className="label">Bio</span>
            <textarea value={bio} onChange={(event) => setBio(event.target.value)} className="field min-h-20" />
            <span className="mt-3 block text-xs text-slate-400">This will be displayed on your profile.</span>
          </label>
          <div className="flex justify-end">
            <button className="primary-btn">
              <Icon name="save" className="h-5 w-5" />
              Save Changes
            </button>
          </div>
        </div>
      </section>

      <section className="mt-7 flex max-w-xl items-center justify-between rounded-lg border border-slate-100 bg-white p-6 shadow-[0_18px_45px_rgba(15,23,42,0.035)]">
        <div className="flex items-center gap-4">
          <span className="grid h-12 w-12 place-items-center rounded-md bg-slate-50 text-slate-500">
            <Icon name="lock" className="h-6 w-6" />
          </span>
          <div>
            <h2 className="text-lg font-bold text-slate-950">Password</h2>
            <p className="text-sm text-slate-500">Update your account password</p>
          </div>
        </div>
        <button onClick={() => setPasswordOpen(true)} className="secondary-btn py-2">
          Change
        </button>
      </section>

      <Modal
        title="Change Password"
        icon="lock"
        open={passwordOpen}
        onClose={() => setPasswordOpen(false)}
      >
        <form className="grid gap-5">
          <label>
            <span className="label">Current Password</span>
            <input type="password" className="field" />
          </label>
          <label>
            <span className="label">New Password</span>
            <input type="password" className="field" />
          </label>
          <div className="grid gap-3 pt-2 sm:grid-cols-2">
            <button type="button" onClick={() => setPasswordOpen(false)} className="secondary-btn">
              Cancel
            </button>
            <button type="button" onClick={() => setPasswordOpen(false)} className="primary-btn">
              Update Password
            </button>
          </div>
        </form>
      </Modal>
    </>
  );
};

export default EmployeeSettings;
