import React, { useState } from 'react';

const sections = [
  { id: 'role-templates', label: 'Role Templates' },
  { id: 'voice-console', label: 'Voice Search' },
  { id: 'matches', label: 'Instant Matches' },
  { id: 'daily-feed', label: 'Daily Feed' },
  { id: 'mass-hire', label: 'Mass Hire' },
  { id: 'spot-hire', label: 'Spot Hire' },
];

const Sidebar = ({ activeSection, setActiveSection, user, onLogout, isOpen, setIsOpen }) => (
  <aside className={`fixed top-0 left-0 h-full w-60 bg-linear-to-b from-indigo-50 via-white to-purple-50 border-r border-indigo-100 shadow-xl flex flex-col z-30 transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`} style={{ minWidth: '15rem' }}>
    <div className="flex items-center gap-2 px-6 py-7 border-b border-indigo-100 select-none relative">
      <span className="text-2xl font-extrabold text-indigo-700 tracking-tight">InstHIre</span>
      <span className="ml-2 text-xs font-semibold text-indigo-400 bg-indigo-50 rounded px-2 py-0.5">MSME</span>
      <button
        className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full hover:bg-indigo-100 transition"
        onClick={() => setIsOpen(false)}
        aria-label="Close sidebar"
      >
        <svg className="w-5 h-5 text-indigo-700" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
      </button>
    </div>
    <nav className="flex-1 flex flex-col gap-1 px-4 py-6">
      {sections.map((section) => (
        <button
          key={section.id}
          className={`w-full flex items-center gap-3 text-left px-4 py-2 rounded-lg font-medium transition text-indigo-700 hover:bg-indigo-100/80 hover:text-indigo-900 focus:outline-none focus:ring-2 focus:ring-indigo-300/40 ${activeSection === section.id ? 'bg-indigo-100 text-indigo-900 font-bold shadow' : ''}`}
          onClick={() => setActiveSection(section.id)}
        >
          {section.label}
        </button>
      ))}
    </nav>
    <div className="px-6 pb-7 mt-auto flex flex-col gap-2 border-t border-indigo-100">
      <span className="text-xs text-slate-500 mb-2 truncate">{user?.company || 'Your outlet'}</span>
      <button
        className="rounded-full bg-linear-to-r from-indigo-500 to-purple-500 px-5 py-2 text-sm font-semibold text-white shadow hover:scale-105 transition"
        onClick={onLogout}
      >
        Logout
      </button>
    </div>
  </aside>
);

export default Sidebar;
