const Footer = () => (
  <footer className="relative mt-20 bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white">
    <div className="absolute inset-0 opacity-40 blur-3xl" style={{ background: 'radial-gradient(circle at 30% 20%, #818cf8, transparent 55%)' }} />
    <div className="relative mx-auto max-w-6xl px-6 py-14 space-y-12">
     

      <div className="grid gap-10 text-sm text-white/80 md:grid-cols-4">
        <div className="space-y-3">
          <p className="text-2xl font-bold text-white">InstHire</p>
          <p>
            Hyperlocal hiring stack crafted for MSMEs. Voice, QR and chat-first workflows for every
            store, salon, cloud kitchen and fleet.
          </p>
        </div>
        <div>
          <h3 className="font-semibold text-white mb-3">For Providers</h3>
          <ul className="space-y-2">
            <li>Smart role templates</li>
            <li>Instant matches & feed</li>
            <li>Call notes + auto offers</li>
            <li>AI Copilot</li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-white mb-3">For Seekers</h3>
          <ul className="space-y-2">
            <li>Live availability toggle</li>
            <li>Offer inbox & chat</li>
            <li>QR spot-hire intake</li>
            <li>Guided interview prep</li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-white mb-3">Company</h3>
          <ul className="space-y-2">
            <li>About InstHire</li>
            <li>Help & safety</li>
            <li>Terms & privacy</li>
            <li>hello@insthire.app</li>
          </ul>
        </div>
      </div>

      <div className="flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-white/60 md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} InstHire Labs. All rights reserved.</p>
        <div className="flex gap-4">
          <span>LinkedIn</span>
          <span>Twitter</span>
          <span>Community</span>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
