const MatchedCandidates = ({ matches = [], onCall, onHire, hireInProgress }) => {
  if (!matches.length) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-200 p-6 text-center text-slate-500">
        No matches yet — start with a template or try a voice command.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {matches.map((candidate) => (
        <div
          key={candidate.id}
          className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 md:flex-row md:items-center"
        >
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-lg font-semibold text-slate-900">{candidate.name}</p>
              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600">
                Score {candidate.score ?? 0}
              </span>
            </div>
            <p className="text-sm text-slate-600">
              {candidate.experienceYears} yrs • {candidate.location} • {candidate.education}
            </p>
            <p className="text-sm text-slate-600">
              Expected ₹{candidate.salaryExpectation?.toLocaleString()} • Ready {candidate.readyFrom}
            </p>
            <div className="mt-3 flex flex-wrap gap-2 text-xs text-slate-600">
              {candidate.badges?.map((badge) => (
                <span key={badge} className="rounded-full bg-slate-50 px-2 py-0.5 ring-1 ring-slate-200">
                  {badge}
                </span>
              ))}
              {candidate.tags?.map((tag) => (
                <span key={tag} className="rounded-full bg-slate-50 px-2 py-0.5 ring-1 ring-slate-200">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-2 md:w-48">
            <button
              type="button"
              onClick={() => onCall(candidate)}
              className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              One-tap Call
            </button>
            <button
              type="button"
              onClick={() => onHire(candidate)}
              disabled={hireInProgress === candidate.id}
              className="rounded-xl border border-indigo-200 px-4 py-2 text-sm font-semibold text-indigo-600 transition hover:bg-indigo-50"
            >
              {hireInProgress === candidate.id ? 'Processing…' : 'Hire & Auto-offer'}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default MatchedCandidates;

