// Main header for the public-facing site
import { Link } from "react-router-dom";
import { useAuthContext } from "../../context/useAuthContext";

export default function Header() {
  const { isAuthenticated } = useAuthContext();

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
            <div className="hidden text-xs text-white/60 group-hover:text-white/70 sm:block">
              Interpreter management
            </div>
          </div>
        </Link>

        <nav className="flex items-center gap-4 text-sm sm:gap-6">
          <Link
            to="/admin/interpreters"
            className="text-white/70 hover:text-white transition"
          >
            Interpreters
          </Link>

          {!isAuthenticated && (
            <>
              <Link
                to="/login"
                className="text-white/70 hover:text-white transition"
              >
                Login
              </Link>
              {/* Hidden on phones, where the login page links to it */}
              <Link
                to="/register"
                className="hidden rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-400 px-4 py-2 font-semibold text-slate-950 hover:opacity-95 transition sm:inline-flex"
              >
                Register
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
