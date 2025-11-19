const VoiceConsole = ({
  isListening,
  onStart,
  onStop,
  lastTranscript,
  lastResult,
  error,
  templateName,
}) => (
  <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Voice hiring</p>
        <p className="text-xl font-semibold text-slate-900">“Hire in under 60 seconds”</p>
        <p className="text-sm text-slate-500">
          Currently matching against <span className="font-semibold">{templateName}</span>
        </p>
      </div>
      <button
        type="button"
        onClick={isListening ? onStop : onStart}
        className={`rounded-full px-6 py-2 text-sm font-semibold text-white shadow transition ${
          isListening ? 'bg-red-500 hover:bg-red-600' : 'bg-indigo-600 hover:bg-indigo-700'
        }`}
      >
        {isListening ? 'Stop listening' : 'Hold to speak'}
      </button>
    </div>
    <div className="mt-4 grid gap-4 md:grid-cols-3">
      <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
        <p className="text-xs uppercase tracking-wide text-slate-500">Live transcript</p>
        <p className="mt-2 min-h-[40px] font-medium text-slate-900">
          {lastTranscript || 'Tap mic and say “Show delivery boys in JP Nagar”'}
        </p>
      </div>
      <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
        <p className="text-xs uppercase tracking-wide text-slate-500">Matched filters</p>
        {lastResult ? (
          <ul className="mt-2 list-disc space-y-1 pl-4 text-slate-900">
            {lastResult.location && <li>Location: {lastResult.location}</li>}
            {lastResult.filters?.education && <li>Education: {lastResult.filters.education}</li>}
            <li>Template: {lastResult.templateId}</li>
          </ul>
        ) : (
          <p className="mt-2 text-slate-500">We auto-fill salary, hours and filters for you.</p>
        )}
      </div>
      <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
        <p className="text-xs uppercase tracking-wide text-slate-500">Status</p>
        {error ? (
          <p className="mt-2 text-red-600">{error}</p>
        ) : (
          <p className="mt-2 text-slate-900">
            {isListening ? 'Listening...' : 'Tap mic and speak naturally'}
          </p>
        )}
      </div>
    </div>
  </div>
);

export default VoiceConsole;


