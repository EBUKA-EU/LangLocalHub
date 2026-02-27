// Main content section showing feature cards
import { featureCards } from "../../data/featureCards";

export default function MainContent() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
      <div className="grid gap-6 md:grid-cols-3">
        {/* Render each feature card */}
        {featureCards.map((i) => (
          <div
            key={i.title}
            className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-lg shadow-black/30"
          >
            {/* Card icon */}
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/10">
              <span className="text-xl">{i.icon}</span>
            </div>
            {/* Card title */}
            <h3 className="mt-4 text-lg font-semibold">{i.title}</h3>
            {/* Card description */}
            <p className="mt-2 text-sm text-white/70 leading-relaxed">
              {i.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
