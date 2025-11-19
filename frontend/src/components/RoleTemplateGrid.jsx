const RoleTemplateGrid = ({ templates = [], selectedId, onSelect }) => (
  <div className="grid gap-6 md:grid-cols-3">
    {templates.map((template) => {
      const active = selectedId === template.id;
      return (
        <button
          key={template.id}
          type="button"
          onClick={() => onSelect(template)}
          className={`rounded-2xl border-2 p-5 text-left transition shadow-lg hover:scale-105 hover:border-indigo-400 hover:bg-indigo-50/60 focus:outline-none focus:ring-2 focus:ring-indigo-400/50 ${
            active
              ? 'border-indigo-500 bg-gradient-to-br from-indigo-100 to-purple-100 shadow-xl scale-105'
              : 'border-slate-200 bg-white'
          }`}
        >
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold uppercase tracking-widest text-indigo-600">
              {template.name}
            </p>
            {active && <span className="rounded-full bg-indigo-200 px-3 py-1 text-xs font-semibold text-indigo-900 shadow">Active</span>}
          </div>
          <p className="mt-2 text-base text-slate-900 font-medium">{template.description}</p>
          <p className="mt-4 text-sm font-semibold text-indigo-700">
            ₹{template.salaryRange.min.toLocaleString()} - ₹{template.salaryRange.max.toLocaleString()}
          </p>
          <p className="text-xs text-slate-500">{template.workHours}</p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-600">
            {template.recommendedSkills.slice(0, 3).map((skill) => (
              <span key={skill} className="rounded-full bg-indigo-50 px-2 py-0.5 ring-1 ring-indigo-200">
                {skill}
              </span>
            ))}
          </div>
        </button>
      );
    })}
  </div>
);

export default RoleTemplateGrid;


