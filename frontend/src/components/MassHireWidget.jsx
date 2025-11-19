import { useState } from 'react';

const MassHireWidget = ({ onPlan, loading, suggestions = [], templateName }) => {
  const [count, setCount] = useState(5);
  const [location, setLocation] = useState('');

  const handleSubmit = () => {
    onPlan({ count: Number(count) || 1, location });
  };

  return (
    <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-indigo-50 to-white p-5">
      <p className="text-xs font-semibold uppercase text-slate-500">Mass hiring</p>
      <p className="text-xl font-semibold text-slate-900">“Hire 5 helpers for tomorrow”</p>
      <p className="text-sm text-slate-600">
        We’ll auto-suggest the best matches for {templateName}. Just pick and confirm.
      </p>
      <div className="mt-4 flex flex-col gap-3 md:flex-row">
        <input
          type="number"
          min="1"
          className="rounded-2xl border border-slate-200 px-3 py-2 text-sm focus:border-indigo-400 focus:outline-none"
          value={count}
          onChange={(event) => setCount(event.target.value)}
        />
        <input
          className="flex-1 rounded-2xl border border-slate-200 px-3 py-2 text-sm focus:border-indigo-400 focus:outline-none"
          placeholder="Optional location filter"
          value={location}
          onChange={(event) => setLocation(event.target.value)}
        />
        <button
          type="button"
          onClick={handleSubmit}
          disabled={loading}
          className="rounded-2xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:opacity-50"
        >
          {loading ? 'Planning...' : 'Suggest hires'}
        </button>
      </div>
      {suggestions.length > 0 && (
        <div className="mt-4 space-y-2">
          {suggestions.map((candidate) => (
            <div
              key={candidate.id}
              className="flex items-center justify-between rounded-2xl bg-white/80 p-3 text-sm text-slate-600"
            >
              <p className="font-semibold text-slate-900">
                {candidate.name}{' '}
                <span className="text-xs font-normal text-slate-500">
                  • {candidate.location} • {candidate.experienceYears} yrs
                </span>
              </p>
              <span className="text-xs text-indigo-600">Ready {candidate.readyFrom}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MassHireWidget;


