const FeedSection = ({ title, items = [] }) => (
  <div className="rounded-2xl border border-slate-200 bg-white p-4">
    <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">{title}</p>
    <div className="mt-3 space-y-3">
      {items.length === 0 && (
        <p className="text-sm text-slate-500">We’ll drop fresh profiles here every few minutes.</p>
      )}
      {items.slice(0, 5).map((item) => (
        <div key={item.id} className="flex items-center justify-between rounded-xl bg-slate-50 p-3">
          <div>
            <p className="text-sm font-semibold text-slate-900">{item.name}</p>
            <p className="text-xs text-slate-600">
              {item.location} • {item.experienceYears} yrs • ₹
              {item.salaryExpectation?.toLocaleString()}
            </p>
          </div>
          <span className="text-xs text-slate-500">{item.readyFrom}</span>
        </div>
      ))}
    </div>
  </div>
);

const DailyFeed = ({ feed }) => {
  if (!feed) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-200 bg-white/70 p-6 text-center text-sm text-slate-500">
        Daily feed warming up — switch role templates or refresh to see live candidates.
      </div>
    );
  }
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <FeedSection title="New nearby" items={feed.newNearby} />
      <FeedSection title="Actively looking today" items={feed.lookingToday} />
      <FeedSection title="Recently active on similar jobs" items={feed.similarApplicants} />
    </div>
  );
};

export default DailyFeed;


