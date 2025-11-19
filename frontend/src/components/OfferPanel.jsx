const OfferPanel = ({ payload, onClose }) => {
  if (!payload) return null;

  return (
    <div className="fixed inset-0 z-20 flex justify-end bg-black/30">
      <div className="h-full w-full max-w-md bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase text-slate-500">Auto offer</p>
            <p className="text-xl font-semibold text-slate-900">{payload.candidate.name}</p>
          </div>
          <button type="button" onClick={onClose} className="text-slate-400 hover:text-slate-600">
            ✕
          </button>
        </div>
        <div className="mt-4 rounded-2xl bg-slate-50 p-4 text-sm text-slate-900">
          <p className="text-xs uppercase tracking-wide text-slate-500">WhatsApp message</p>
          <p className="mt-2 whitespace-pre-line">{payload.offerMessage}</p>
        </div>
        <div className="mt-4 rounded-2xl bg-slate-50 p-4 text-sm text-slate-900">
          <p className="text-xs uppercase tracking-wide text-slate-500">Auto JD</p>
          <p className="mt-2 whitespace-pre-line">{payload.jobDescription}</p>
        </div>
      </div>
    </div>
  );
};

export default OfferPanel;


