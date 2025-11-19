import { useState } from 'react';

const roleTemplateOptions = [
  { id: 'delivery', label: 'Delivery' },
  { id: 'retail', label: 'Retail' },
  { id: 'helper', label: 'Helper' },
  { id: 'housekeeping', label: 'Housekeeping' },
  { id: 'sales', label: 'Sales' },
];

const AuthForm = ({ mode = 'login', variant = 'employer', loading, onSubmit, error }) => {
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    password: '',
    phone: '',
    roleTemplateId: roleTemplateOptions[0].id,
    location: '',
    experienceYears: '',
    salaryExpectation: '',
  });

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(form);
  };

  const isRegister = mode === 'register';
  const isWorker = variant === 'worker';

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {isRegister && (
        <>
          {isWorker ? (
            <input
              className="w-full rounded-2xl border border-slate-200 p-3 text-sm focus:border-indigo-400 focus:outline-none"
              placeholder="Full name"
              value={form.name}
              onChange={(event) => handleChange('name', event.target.value)}
            />
          ) : (
            <>
              <input
                className="w-full rounded-2xl border border-slate-200 p-3 text-sm focus:border-indigo-400 focus:outline-none"
                placeholder="Full name"
                value={form.name}
                onChange={(event) => handleChange('name', event.target.value)}
              />
              <input
                className="w-full rounded-2xl border border-slate-200 p-3 text-sm focus:border-indigo-400 focus:outline-none"
                placeholder="Company / Store name"
                value={form.company}
                onChange={(event) => handleChange('company', event.target.value)}
              />
            </>
          )}
          {isWorker && (
            <>
              <input
                className="w-full rounded-2xl border border-slate-200 p-3 text-sm focus:border-indigo-400 focus:outline-none"
                placeholder="Phone number"
                value={form.phone}
                onChange={(event) => handleChange('phone', event.target.value)}
              />
              <select
                className="w-full rounded-2xl border border-slate-200 p-3 text-sm focus:border-indigo-400 focus:outline-none"
                value={form.roleTemplateId}
                onChange={(event) => handleChange('roleTemplateId', event.target.value)}
              >
                {roleTemplateOptions.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </select>
              <input
                className="w-full rounded-2xl border border-slate-200 p-3 text-sm focus:border-indigo-400 focus:outline-none"
                placeholder="Location"
                value={form.location}
                onChange={(event) => handleChange('location', event.target.value)}
              />
              <div className="grid gap-3 md:grid-cols-2">
                <input
                  className="w-full rounded-2xl border border-slate-200 p-3 text-sm focus:border-indigo-400 focus:outline-none"
                  placeholder="Experience (years)"
                  value={form.experienceYears}
                  onChange={(event) => handleChange('experienceYears', event.target.value)}
                />
                <input
                  className="w-full rounded-2xl border border-slate-200 p-3 text-sm focus:border-indigo-400 focus:outline-none"
                  placeholder="Expected salary"
                  value={form.salaryExpectation}
                  onChange={(event) => handleChange('salaryExpectation', event.target.value)}
                />
              </div>
            </>
          )}
        </>
      )}
      <input
        className="w-full rounded-2xl border border-slate-200 p-3 text-sm focus:border-indigo-400 focus:outline-none"
        placeholder="Email address"
        type="email"
        value={form.email}
        onChange={(event) => handleChange('email', event.target.value)}
      />
      <input
        className="w-full rounded-2xl border border-slate-200 p-3 text-sm focus:border-indigo-400 focus:outline-none"
        placeholder="Password"
        type="password"
        value={form.password}
        onChange={(event) => handleChange('password', event.target.value)}
      />
      {error && <p className="text-sm text-red-600">{error}</p>}
      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:opacity-50"
      >
        {loading
          ? 'Please wait...'
          : isRegister
            ? isWorker
              ? 'Create worker account'
              : 'Create dashboard'
            : 'Enter dashboard'}
      </button>
    </form>
  );
};

export default AuthForm;


