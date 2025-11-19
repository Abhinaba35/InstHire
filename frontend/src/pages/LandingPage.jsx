import Footer from '../components/Footer.jsx';

const LandingPage = ({ onNavigate }) => (
  <div className="relative min-h-screen flex flex-col items-center justify-center bg-linear-to-br from-indigo-100 via-purple-100 to-sky-50 overflow-hidden">
    {/* SVG Hero Background */}
    <svg className="absolute top-0 left-0 w-full h-96 md:h-152 -z-10" viewBox="0 0 1440 480" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path fill="url(#paint0_linear)" fillOpacity="1" d="M0,160L60,154.7C120,149,240,139,360,154.7C480,171,600,213,720,229.3C840,245,960,235,1080,208C1200,181,1320,139,1380,117.3L1440,96L1440,0L1380,0C1320,0,1200,0,1080,0C960,0,840,0,720,0C600,0,480,0,360,0C240,0,120,0,60,0L0,0Z" />
      <defs>
        <linearGradient id="paint0_linear" x1="0" y1="0" x2="1440" y2="480" gradientUnits="userSpaceOnUse">
          <stop stopColor="#6366f1" />
          <stop offset="1" stopColor="#a5b4fc" />
        </linearGradient>
      </defs>
    </svg>
    <div className="z-10 flex flex-col items-center justify-center w-full px-4 pt-24 pb-12">
      <h1 className="text-5xl md:text-6xl font-extrabold text-indigo-700 mb-6 drop-shadow-lg tracking-tight text-center">
        InstHire · Providers & Seekers in sync
      </h1>
      <p className="text-lg md:text-2xl text-slate-700 mb-10 text-center max-w-2xl">
        InstHire is the hyperlocal co-pilot for MSMEs.<br />
        Providers (shop owners, salon leads, fleet managers) place voice-led requests.<br />
        Seekers keep live cards, mark availability, and chat in one tap.
      </p>
      <div className="flex flex-col md:flex-row gap-6 mt-4 justify-center">
        <button
          className="px-10 py-4 rounded-full bg-linear-to-r from-indigo-500 to-purple-500 text-white font-semibold text-lg shadow hover:scale-105 transition"
          onClick={() => onNavigate('register')}
        >
          Register
        </button>
        <button
          className="px-10 py-4 rounded-full border-2 border-indigo-400 text-indigo-700 font-semibold text-lg bg-white hover:bg-indigo-50 hover:scale-105 transition"
          onClick={() => onNavigate('login')}
        >
          Login
        </button>
      </div>
      {/* How it works */}
      <section className="mt-16 w-full max-w-4xl">
        <h2 className="text-2xl font-bold text-indigo-700 mb-6 text-center">How InstHIre Works</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="flex flex-col items-center text-center">
            <div className="bg-indigo-100 rounded-full p-4 mb-2">
              <svg width="32" height="32" fill="none" viewBox="0 0 24 24"><path d="M12 2v20M2 12h20" stroke="#6366f1" strokeWidth="2" strokeLinecap="round"/></svg>
            </div>
            <p className="font-semibold">1. Choose a Role Template</p>
            <span className="text-slate-600 text-sm">Select from pre-built roles with salary & skills set for you.</span>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="bg-indigo-100 rounded-full p-4 mb-2">
              <svg width="32" height="32" fill="none" viewBox="0 0 24 24"><path d="M12 5v14m7-7H5" stroke="#6366f1" strokeWidth="2" strokeLinecap="round"/></svg>
            </div>
            <p className="font-semibold">2. Voice or Tap to Filter</p>
            <span className="text-slate-600 text-sm">Say what you need or use filters to see instant matches.</span>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="bg-indigo-100 rounded-full p-4 mb-2">
              <svg width="32" height="32" fill="none" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" stroke="#6366f1" strokeWidth="2" strokeLinecap="round"/></svg>
            </div>
            <p className="font-semibold">3. Call, Hire, Done!</p>
            <span className="text-slate-600 text-sm">One-tap call, update status, and send auto-offer instantly.</span>
          </div>
        </div>
      </section>
      {/* Profession Gallery - moved before Key Features */}
      <section className="w-full max-w-5xl mx-auto my-16">
        <h3 className="text-xl font-bold text-indigo-700 mb-6 text-center">Popular Professions</h3>
        <div className="flex flex-wrap justify-center gap-6">
          {[
            { src: '/delivery.jpg', alt: 'Delivery', label: 'Delivery Executive', w: 220, h: 180 },
            { src: '/house.jpg', alt: 'Housekeeping', label: 'Housekeeping', w: 220, h: 180 },
            { src: '/kitchen.jpg', alt: 'Kitchen', label: 'Kitchen Staff', w: 220, h: 180 },
            { src: '/sales.jpg', alt: 'Sales', label: 'Sales Associate', w: 220, h: 180 },
            { src: '/images.jpeg', alt: 'Other', label: 'Other', w: 220, h: 180 },
          ].map((img) => (
            <div key={img.alt} className="relative flex flex-col items-center">
              <img
                src={img.src}
                alt={img.alt}
                width={img.w}
                height={img.h}
                className="object-cover rounded-2xl border border-indigo-100 shadow-lg"
                style={{ width: img.w, height: img.h }}
              />
              <span className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-indigo-700 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg opacity-90">
                {img.label}
              </span>
            </div>
          ))}
        </div>
      </section>
      {/* Key Features */}
      <section className="mt-20 w-full max-w-5xl">
        <h2 className="text-2xl font-bold text-indigo-700 mb-6 text-center">Key Features</h2>
        <div className="grid md:grid-cols-4 gap-8">
          <div className="bg-white rounded-2xl shadow p-6 flex flex-col items-center">
            <span className="text-indigo-500 text-3xl mb-2">⚡️</span>
            <p className="font-semibold mb-1">Instant Matching</p>
            <span className="text-slate-600 text-sm text-center">Get the best candidates for your role in seconds.</span>
          </div>
          <div className="bg-white rounded-2xl shadow p-6 flex flex-col items-center">
            <span className="text-indigo-500 text-3xl mb-2">🎤</span>
            <p className="font-semibold mb-1">Voice Search</p>
            <span className="text-slate-600 text-sm text-center">Just speak to filter candidates by skill, area, or education.</span>
          </div>
          <div className="bg-white rounded-2xl shadow p-6 flex flex-col items-center">
            <span className="text-indigo-500 text-3xl mb-2">📱</span>
            <p className="font-semibold mb-1">One-Tap Hiring</p>
            <span className="text-slate-600 text-sm text-center">Call, update status, and send offers in one click.</span>
          </div>
          <div className="bg-white rounded-2xl shadow p-6 flex flex-col items-center">
            <span className="text-indigo-500 text-3xl mb-2">🟩</span>
            <p className="font-semibold mb-1">Offline Spot-Hiring</p>
            <span className="text-slate-600 text-sm text-center">QR code mode for walk-in candidates—no app needed.</span>
          </div>
        </div>
      </section>
      {/* Why InstHIre */}
      <section className="mt-20 w-full max-w-3xl mb-24">
        <h2 className="text-2xl font-bold text-indigo-700 mb-6 text-center">Why InstHIre?</h2>
        <ul className="space-y-4 text-slate-700 text-lg">
          <li>✅ Save hours every week with automation and smart matching.</li>
          <li>✅ Reduce hiring costs—no agencies, no middlemen.</li>
          <li>✅ Designed for MSMEs: simple, fast, and mobile-friendly.</li>
          <li>✅ Works online and offline, for any hiring volume.</li>
        </ul>
      </section>
    </div>
    {/* Decorative SVG at bottom */}
    <svg className="absolute bottom-0 left-0 w-full h-40 md:h-64 -z-10" viewBox="0 0 1440 320" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path fill="url(#paint1_linear)" fillOpacity="1" d="M0,224L60,197.3C120,171,240,117,360,117.3C480,117,600,171,720,197.3C840,224,960,224,1080,197.3C1200,171,1320,117,1380,90.7L1440,64L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z" />
      <defs>
        <linearGradient id="paint1_linear" x1="0" y1="0" x2="1440" y2="320" gradientUnits="userSpaceOnUse">
          <stop stopColor="#a5b4fc" />
          <stop offset="1" stopColor="#6366f1" />
        </linearGradient>
      </defs>
    </svg>
    <Footer />
  </div>
);

export default LandingPage;
