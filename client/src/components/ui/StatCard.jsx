import Icon from "./Icon.jsx";

const StatCard = ({ label, value, helper, icon = "file" }) => {
  return (
    <div className="stat-card">
      <div>
        <p className="text-[15px] font-semibold text-slate-700">{label}</p>
        <p className="mt-1 text-3xl font-extrabold tracking-tight text-slate-950">{value}</p>
        {helper ? <p className="mt-1 text-sm text-slate-500">{helper}</p> : null}
      </div>
      <div className="stat-icon">
        <Icon name={icon} className="h-6 w-6" />
      </div>
    </div>
  );
};

export default StatCard;
