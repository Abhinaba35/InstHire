const Footer = () => (
  <footer className="relative z-10 w-full bg-black py-12 mt-16">
    <div className="mx-auto max-w-6xl rounded-3xl bg-white px-6 py-10 grid grid-cols-1 md:grid-cols-4 gap-10 text-sm text-black shadow-xl">
      {/* Brand Section */}
      <div>
        <p className="text-2xl font-bold text-slate-900">InstHire</p>
        <p className="text-slate-600 mt-2">
          Connecting workers and employers instantly through hyperlocal hiring.
        </p>
        <p className="text-slate-500 mt-3">
          Built to make hiring fast, simple, and accessible for MSMEs.
        </p>
      </div>

      {/* Product Section */}
      <div>
        <h3 className="font-semibold text-slate-900 mb-3">Product</h3>
        <ul className="space-y-2 text-slate-600">
          <li>Browse Workers</li>
          <li>Post Requirements</li>
          <li>Instant Matching</li>
          <li>Verified Profiles</li>
        </ul>
      </div>

      {/* Support Section */}
      <div>
        <h3 className="font-semibold text-slate-900 mb-3">Support</h3>
        <ul className="space-y-2 text-slate-600">
          <li>Help & FAQs</li>
          <li>How InstHire Works</li>
          <li>Safety Guidelines</li>
          <li>Contact Support</li>
        </ul>
      </div>

      {/* Legal Section */}
      <div>
        <h3 className="font-semibold text-slate-900 mb-3">Legal</h3>
        <ul className="space-y-2 text-slate-600">
          <li>Terms of Service</li>
          <li>Privacy Policy</li>
          <li>User Guidelines</li>
        </ul>
      </div>
    </div>

    <div className="mt-6 text-center text-white/70 text-xs">
      © {new Date().getFullYear()} InstHire Labs — All rights reserved.
    </div>
  </footer>
);

export default Footer;
