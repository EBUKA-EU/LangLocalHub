// Hero section for the homepage, includes intro, CTAs, and stats
import Field from "./Field";
import Stat from "./Stats";
import { heroStats } from "../../data/heroStats";
import { languageOptions } from "../../data/languageOptions";
import { serviceOptions } from "../../data/serviceOptions";
import { Link } from "react-router-dom";

export default function Hero() {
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
            {/* New badge */}
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs text-white/80 ring-1 ring-white/15">
              <span>New</span>
              <span className="text-white/40">•</span>
              <span>Upwork-style, built for language pros</span>
            </div>

            {/* Main headline */}
            <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">
              Where clients hire{" "}
              <span className="bg-gradient-to-r from-indigo-400 to-cyan-300 bg-clip-text text-transparent">
                language & localization specialists
              </span>{" "}
              fast.
            </h1>

            {/* Description paragraph */}
            <p className="mt-5 text-white/70 leading-relaxed">
              LangLocalHub connects interpreters, translators, and localization
              experts with real projects — from medical and legal interpreting
              to software localization and transcreation.
            </p>

            {/* Call-to-action buttons */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/jobs"
                className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-indigo-500 to-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 hover:opacity-95 transition"
              >
                Explore Jobs
              </Link>
              <Link
                to="/signup"
                className="inline-flex items-center justify-center rounded-2xl bg-white/10 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/15 hover:bg-white/15 transition"
              >
                Join as a Specialist
              </Link>
            </div>

            {/* Stats grid */}
            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {heroStats.map((s) => (
                <Stat key={s.label} label={s.label} value={s.value} />
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl shadow-black/40">
            <div className="flex items-center justify-between">
              <div className="text-sm font-semibold text-white">
                Quick Match
              </div>
              <div className="text-xs text-white/60">
                Demo UI (frontend-ready)
              </div>
            </div>

            <div className="mt-5 grid gap-3">
              <Field label="Service">
                <select className="w-full rounded-xl bg-slate-950/60 px-3 py-2 text-sm text-white ring-1 ring-white/10 focus:outline-none focus:ring-2 focus:ring-cyan-300/60">
                  {serviceOptions.map((opt) => (
                    <option key={opt}>{opt}</option>
                  ))}
                </select>
              </Field>

              <div className="grid grid-cols-2 gap-3">
                <Field label="From">
                  <select className="w-full rounded-xl bg-slate-950/60 px-3 py-2 text-sm text-white ring-1 ring-white/10 focus:outline-none focus:ring-2 focus:ring-cyan-300/60">
                    {languageOptions.map((opt) => (
                      <option key={opt}>{opt}</option>
                    ))}
                  </select>
                </Field>
                <Field label="To">
                  <select className="w-full rounded-xl bg-slate-950/60 px-3 py-2 text-sm text-white ring-1 ring-white/10 focus:outline-none focus:ring-2 focus:ring-cyan-300/60">
                    {languageOptions.map((opt) => (
                      <option key={opt}>{opt}</option>
                    ))}
                  </select>
                </Field>
              </div>

              <Field label="Details">
                <textarea
                  rows={4}
                  placeholder="e.g., 45-min medical appointment, video call, Halifax time."
                  className="w-full resize-none rounded-xl bg-slate-950/60 px-3 py-2 text-sm text-white placeholder:text-white/35 ring-1 ring-white/10 focus:outline-none focus:ring-2 focus:ring-indigo-400/50"
                />
              </Field>

              <button className="mt-1 inline-flex items-center justify-center rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-slate-950 hover:bg-white/90 transition">
                Find Specialists
              </button>

              <div className="text-xs text-white/55">
                Next step: connect this form to your Render API search endpoint.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
