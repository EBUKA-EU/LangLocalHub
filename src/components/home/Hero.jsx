// Hero section for the homepage: introduction, main buttons and access levels
import { Link } from "react-router-dom";
import { useAuthContext } from "../../context/useAuthContext";
import { accessLevels } from "../../data/accessLevels";

export default function Hero() {
  const { isAuthenticated } = useAuthContext();

  return (
    <section className="relative overflow-hidden">
      {/* Decorative blurred background shapes */}
      <div className="absolute inset-0">
        <div className="absolute -top-32 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="absolute top-24 right-[-140px] h-[460px] w-[460px] rounded-full bg-cyan-400/15 blur-3xl" />
        <div className="absolute bottom-[-220px] left-[-180px] h-[520px] w-[520px] rounded-full bg-fuchsia-500/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            {/* Main headline */}
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Manage your{" "}
              <span className="bg-gradient-to-r from-indigo-400 to-cyan-300 bg-clip-text text-transparent">
                interpreters
              </span>{" "}
              in one place.
            </h1>

            {/* Description paragraph */}
            <p className="mt-5 text-white/70 leading-relaxed">
              LangLocalHub keeps track of interpreters, the languages they work
              in, their credentials and performance, and the calls they take.
            </p>

            {/* Main buttons */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/admin/interpreters"
                className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-indigo-500 to-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 hover:opacity-95 transition"
              >
                View Interpreters
              </Link>
              {!isAuthenticated && (
                <Link
                  to="/register"
                  className="inline-flex items-center justify-center rounded-2xl bg-white/10 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/15 hover:bg-white/15 transition"
                >
                  Create an Account
                </Link>
              )}
            </div>
          </div>

          {/* What each kind of visitor can do */}
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl shadow-black/40">
            <h2 className="text-sm font-semibold text-white">
              Who can do what
            </h2>
            <dl className="mt-5 grid gap-3">
              {accessLevels.map((level) => (
                <div
                  key={level.who}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4"
                >
                  <dt className="text-sm font-semibold text-white">
                    {level.who}
                  </dt>
                  <dd className="mt-1 text-sm text-white/70">{level.can}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
