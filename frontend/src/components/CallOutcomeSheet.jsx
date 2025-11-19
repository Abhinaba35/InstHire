import { useState } from 'react';

const STATUS_OPTIONS = [
  { id: 'not_available', label: 'Not Available', note: 'Already joined elsewhere' },
  { id: 'salary_mismatch', label: 'Salary mismatch', note: 'Discussed budget, mismatch' },
  { id: 'no_answer', label: 'No answer', note: 'Call went unanswered' },
  { id: 'next_round', label: 'Next round', note: 'Move to next round tomorrow' },
  { id: 'hired', label: 'Hired', note: 'Confirmed and onboarding' },
];

const CallOutcomeSheet = ({ candidate, onClose, onSubmit, loading }) => {
  const [status, setStatus] = useState(STATUS_OPTIONS[0].id);
  const [note, setNote] = useState('');

  if (!candidate) return null;

  return (
    <div className="fixed inset-0 z-30 flex items-end bg-black/40 p-4 md:items-center">
      <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-semibold uppercase text-slate-500">Call outcome</p>
            <p className="text-xl font-semibold text-slate-900">{candidate.name}</p>
            <p className="text-sm text-slate-500">{candidate.phone}</p>
          </div>
          <button type="button" onClick={onClose} className="text-slate-400 hover:text-slate-600">
            ✕
          </button>
        </div>
        <div className="mt-4 space-y-2">
          {STATUS_OPTIONS.map((option) => (
            <label
              key={option.id}
              className={`flex cursor-pointer items-start gap-2 rounded-2xl border p-3 text-sm transition ${
                status === option.id ? 'border-indigo-400 bg-indigo-50' : 'border-slate-200'
              }`}
            >
              <input
                type="radio"
                name="status"
                value={option.id}
                checked={status === option.id}
                onChange={() => setStatus(option.id)}
                className="mt-1"
              />
              <div>
                <p className="font-semibold text-slate-900">{option.label}</p>
                <p className="text-xs text-slate-500">{option.note}</p>
              </div>
            </label>
          ))}
        </div>
        <textarea
          placeholder="Smart note (optional)"
          className="mt-4 w-full rounded-2xl border border-slate-200 p-3 text-sm focus:border-indigo-400 focus:outline-none"
          rows={3}
          value={note}
          onChange={(event) => setNote(event.target.value)}
        />
        <button
          type="button"
          disabled={loading}
          onClick={() => onSubmit(status, note)}
          className="mt-4 w-full rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:opacity-50"
        >
          {loading ? 'Updating...' : 'Update status'}
        </button>
      </div>
    </div>
  );
};

export default CallOutcomeSheet;


