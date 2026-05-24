const PageHeader = ({ title, subtitle, action }) => {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <h1 className="text-[26px] font-bold tracking-tight text-slate-950">{title}</h1>
        {subtitle ? <p className="mt-1 text-[15px] text-slate-500">{subtitle}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
};

export default PageHeader;
