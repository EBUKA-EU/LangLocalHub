import { useEffect, useRef, useState } from "react";
import { navLinks } from "../../data/navLinks";
import { portalLinks } from "../../data/portalLinks";
import PortalItem from "./PortalItem";

export default function Header() {
  const [open, setOpen] = useState(false);
  const panelRef = useRef(null);

  useEffect(() => {
    const onClick = (e) => {
      if (!panelRef.current) return;
      if (!panelRef.current.contains(e.target)) setOpen(false);
    };
    window.addEventListener("mousedown", onClick);
    return () => window.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur supports-[backdrop-filter]:bg-slate-950/50">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <a href="/" className="group flex items-center gap-2">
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
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-sm text-white/70 hover:text-white transition"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="/post-job"
            className="hidden sm:inline-flex items-center rounded-xl bg-white/10 px-3 py-2 text-sm text-white/90 ring-1 ring-white/15 hover:bg-white/15 transition"
          >
            Post a Job
          </a>

          <div
            className="relative"
            ref={panelRef}
            onMouseEnter={() => setOpen(true)}
            onMouseLeave={() => setOpen(false)}
          >
            <button
              onClick={() => setOpen((v) => !v)}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950 hover:opacity-95 transition"
              aria-haspopup="menu"
              aria-expanded={open}
            >
              Sign In
              <span className="text-slate-950/70">▾</span>
            </button>

            {open && (
              <div
                role="menu"
                className="absolute right-0 mt-3 w-72 overflow-hidden rounded-2xl border border-white/10 bg-slate-950 shadow-2xl shadow-black/40"
              >
                <div className="px-4 py-3 border-b border-white/10">
                  <div className="text-xs uppercase tracking-wider text-white/50">
                    Choose a portal
                  </div>
                  <div className="text-sm font-semibold text-white">
                    Sign in to continue
                  </div>
                </div>

                <div className="p-2">
                  {portalLinks.map((p) => (
                    <PortalItem
                      key={p.title}
                      href={p.href}
                      title={p.title}
                      desc={p.desc}
                      icon={p.icon}
                    />
                  ))}
                </div>

                <div className="px-4 py-3 border-t border-white/10 text-xs text-white/60">
                  New here?{" "}
                  <a className="text-cyan-300 hover:text-cyan-200" href="/signup">
                    Create an account
                  </a>
                </div>
              </div>
            )}
          </div>

          <button className="md:hidden inline-flex items-center justify-center rounded-xl bg-white/10 px-3 py-2 text-white/90 ring-1 ring-white/15 hover:bg-white/15 transition">
            ☰
          </button>
        </div>
      </div>
    </header>
  );
}