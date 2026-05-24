const toneClasses = {
  approved: "bg-emerald-50 text-emerald-700",
  pending: "bg-amber-50 text-amber-700",
  rejected: "bg-red-50 text-red-700",
  neutral: "bg-slate-100 text-slate-600",
  danger: "bg-red-400 text-white",
  progress: "bg-indigo-50 text-indigo-700",
};

const Badge = ({ children, tone = "neutral" }) => {
  return (
    <span className={`inline-flex rounded-md px-3 py-1 text-xs font-bold uppercase ${toneClasses[tone]}`}>
      {children}
    </span>
  );
};

export default Badge;
