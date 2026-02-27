// Dropdown for sign-in options, showing available portals
import { useState } from "react";
import { Link } from "react-router-dom";
import { portalLinks } from "../../data/portalLinks";
import PortalItem from "./PortalItem";

export default function SigninOptions() {
  // State to control dropdown open/close
  const [isOpen, setIsOpen] = useState(false);

  // Toggle dropdown open/close
  function toggleDropdown() {
    setIsOpen((open) => !open);
  }

  // Close dropdown when a portal link or register is clicked
  function handleClose() {
    setIsOpen(false);
  }

  return (
    <div className="relative inline-block">
      {/* Sign In button toggles dropdown on click */}
      <button
        className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950 hover:opacity-95 transition focus:outline-none"
        onClick={toggleDropdown}
        aria-expanded={isOpen}
        aria-haspopup="true"
        type="button"
      >
        Sign In <span className="text-slate-950/70">▼</span>
      </button>

      {/* Dropdown menu for portal sign-in options */}
      {isOpen && (
        <div role="menu" className="absolute right-0 mt-3 w-72 z-50">
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-950 shadow-2xl shadow-black/40">
            {/* Dropdown header */}
            <div className="px-4 py-3 border-b border-white/10">
              <div className="text-xs uppercase tracking-wider text-white/50">
                Choose a portal
              </div>
              <div className="text-sm font-semibold text-white">
                Sign in to continue
              </div>
            </div>

            {/* List of portal sign-in options */}
            <div className="p-2">
              {portalLinks.map((p) => (
                <div key={p.title} onClick={handleClose}>
                  <PortalItem
                    to={p.href}
                    title={p.title}
                    desc={p.desc}
                    icon={p.icon}
                  />
                </div>
              ))}
            </div>

            {/* registration link */}
            <div className="px-4 py-3 border-t border-white/10 text-xs text-white/60">
              New here?{" "}
              <Link
                className="text-cyan-300 hover:text-cyan-200"
                to="/register"
                onClick={handleClose}
              >
                Create an account
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
