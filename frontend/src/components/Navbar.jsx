const Navbar = ({ user, onLogout }) => (
  <nav className="sticky top-0 z-30 w-full bg-white/90 backdrop-blur shadow flex items-center justify-between px-6 py-3 border-b border-indigo-100">
    <div className="flex items-center gap-2 cursor-pointer select-none" onClick={() => window.location.reload()}>
      <span className="text-2xl font-extrabold text-indigo-700 tracking-tight">InstHIre</span>
      <span className="ml-2 text-xs font-semibold text-indigo-400 bg-indigo-50 rounded px-2 py-0.5">MSME</span>
    </div>
    <div className="flex items-center gap-6">
      <span className="hidden md:inline text-slate-600 font-medium">{user?.company || 'Your outlet'}</span>
      <button
        className="rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 px-5 py-2 text-sm font-semibold text-white shadow hover:scale-105 transition"
        onClick={onLogout}
      >
        Logout
      </button>
    </div>
  </nav>
);

export default Navbar;
