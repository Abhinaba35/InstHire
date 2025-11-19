import { useState } from 'react';

const SpotHireModal = ({ open, onClose, onSubmit, templates, loading }) => {
  const [form, setForm] = useState({
    name: '',
    roleTemplateId: '',
    location: '',
    education: '',
    experienceYears: '',
  });

  if (!open) return null;

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    if (!form.name || !form.roleTemplateId) return;
    onSubmit({
      ...form,
      experienceYears: Number(form.experienceYears) || 0,
    });
  };

  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-xl rounded-3xl bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase text-slate-500">Offline spot mode</p>
            <p className="text-xl font-semibold text-slate-900">Scan → capture → auto add</p>
          </div>
          <button type="button" onClick={onClose} className="text-slate-400 hover:text-slate-600">
            ✕
          </button>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <input
            className="rounded-2xl border border-slate-200 p-3 text-sm focus:border-indigo-400 focus:outline-none"
            placeholder="Candidate name"
            value={form.name}
            onChange={(event) => handleChange('name', event.target.value)}
          />
          <select
            className="rounded-2xl border border-slate-200 p-3 text-sm focus:border-indigo-400 focus:outline-none"
            value={form.roleTemplateId}
            onChange={(event) => handleChange('roleTemplateId', event.target.value)}
          >
            <option value="">Select role template</option>
            {templates.map((template) => (
              <option key={template.id} value={template.id}>
                {template.name}
              </option>
            ))}
          </select>
          <input
            className="rounded-2xl border border-slate-200 p-3 text-sm focus:border-indigo-400 focus:outline-none"
            placeholder="Location"
            value={form.location}
            onChange={(event) => handleChange('location', event.target.value)}
          />
          <input
            className="rounded-2xl border border-slate-200 p-3 text-sm focus:border-indigo-400 focus:outline-none"
            placeholder="Education"
            value={form.education}
            onChange={(event) => handleChange('education', event.target.value)}
          />
          <input
            className="rounded-2xl border border-slate-200 p-3 text-sm focus:border-indigo-400 focus:outline-none"
            placeholder="Experience (yrs)"
            value={form.experienceYears}
            onChange={(event) => handleChange('experienceYears', event.target.value)}
          />
        </div>
        <button
          type="button"
          disabled={loading}
          onClick={handleSubmit}
          className="mt-5 w-full rounded-2xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500 disabled:opacity-50"
        >
          {loading ? 'Syncing...' : 'Add to dashboard'}
        </button>
      </div>
    </div>
  );
};

export default SpotHireModal;


