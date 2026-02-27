// Main header for the public-facing site
import { navLinks } from "../../data/navLinks";
import SigninOptions from "./SigninOptions";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    // Sticky header with blur and border
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur supports-[backdrop-filter]:bg-slate-950/50">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        {/* Logo and site name */}
        <Link to="/" className="group flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/15">
            <span className="text-lg">🌍</span>
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold tracking-wide text-white">
              LangLocalHub
            </div>
            <div className="text-xs text-white/60 group-hover:text-white/70">
              Language & Localization Marketplace
            </div>
          </div>
        </Link>

        {/* Navigation links (hidden on mobile) */}
        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((l) => (
            <Link
              key={l.label}
              to={l.href}
              className="text-sm text-white/70 hover:text-white transition"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Right-side actions: Post a Job, Sign In, mobile menu */}
        <div className="flex items-center gap-3">
          {/* Post a Job button (hidden on mobile) */}
          <Link
            to="/post-job"
            className="hidden sm:inline-flex items-center rounded-xl bg-white/10 px-3 py-2 text-sm text-white/90 ring-1 ring-white/15 hover:bg-white/15 transition"
          >
            Post a Job
          </Link>

          {/* Sign in dropdown options */}
          <SigninOptions />

          {/* Mobile menu button (hamburger) */}
          <button className="md:hidden inline-flex items-center justify-center rounded-xl bg-white/10 px-3 py-2 text-white/90 ring-1 ring-white/15 hover:bg-white/15 transition">
            ☰
          </button>
        </div>
      </div>
    </header>
  );
}
