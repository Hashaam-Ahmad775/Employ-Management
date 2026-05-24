import Icon from "./Icon.jsx";

const Modal = ({ title, subtitle, icon, open, onClose, children, size = "max-w-xl" }) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4 backdrop-blur-sm">
      <section className={`w-full ${size} rounded-2xl bg-white p-7 shadow-2xl`}>
        <div className="mb-6 flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            {icon ? <Icon name={icon} className="mt-1 h-6 w-6 text-slate-800" /> : null}
            <div>
              <h2 className="text-2xl font-bold text-slate-950">{title}</h2>
              {subtitle ? <p className="mt-1 text-sm text-slate-500">{subtitle}</p> : null}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            aria-label="Close"
          >
            <Icon name="close" className="h-6 w-6" />
          </button>
        </div>
        {children}
      </section>
    </div>
  );
};

export default Modal;
