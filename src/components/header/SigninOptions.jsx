// Dropdown for sign-in options, showing available portals
import { Link } from "react-router-dom";
import { portalLinks } from "../../data/portalLinks";
import PortalItem from "./PortalItem";

export default function SigninOptions() {
  return (
    <div className="relative inline-block group">
      {/* Sign In button triggers dropdown on hover/focus */}
      <button className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950 hover:opacity-95 transition focus:outline-none">
        Sign In <span className="text-slate-950/70">▼</span>
      </button>

      {/* Dropdown menu for portal sign-in options */}
      <div
        role="menu"
        className="
          absolute right-0 mt-3 w-72 translate-y-1 opacity-0 invisible
          pointer-events-none
          transition-all duration-150
          group-hover:translate-y-0 group-hover:opacity-100 group-hover:visible group-hover:pointer-events-auto
          group-focus-within:translate-y-0 group-focus-within:opacity-100 group-focus-within:visible group-focus-within:pointer-events-auto
        "
      >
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
              <PortalItem
                key={p.title}
                to={p.href}
                title={p.title}
                desc={p.desc}
                icon={p.icon}
              />
            ))}
          </div>

          {/* Footer with registration link */}
          <div className="px-4 py-3 border-t border-white/10 text-xs text-white/60">
            New here?{" "}
            <Link className="text-cyan-300 hover:text-cyan-200" to="/register">
              Create an account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
