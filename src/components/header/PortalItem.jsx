import { Link } from "react-router-dom";
export default function PortalItem({ to, title, desc, icon }) {
    return (
      <Link
        to={to}
        role="menuitem"
        className="group flex gap-3 rounded-xl px-3 py-3 hover:bg-white/5 transition"
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/10">
          <span className="text-lg">{icon}</span>
        </div>
        <div className="min-w-0">
          <div className="text-sm font-semibold text-white">{title}</div>
          <div className="text-xs text-white/60 group-hover:text-white/70">
            {desc}
          </div>
        </div>
      </Link>
    );
  }