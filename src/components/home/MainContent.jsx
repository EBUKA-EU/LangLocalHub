function MainContent() {
    const items = [
      {
        title: "Verified Talent",
        text: "Profiles, credentials, specialties, and availability in one place.",
        icon: "✅",
      },
      {
        title: "Client-Friendly Hiring",
        text: "Post a job, invite specialists, compare proposals, and hire confidently.",
        icon: "🤝",
      },
      {
        title: "Admin Oversight",
        text: "Built-in moderation tools, dispute workflows, and performance analytics.",
        icon: "📊",
      },
    ];
  
    return (
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <div className="grid gap-6 md:grid-cols-3">
          {items.map((i) => (
            <div
              key={i.title}
              className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-lg shadow-black/30"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/10">
                <span className="text-xl">{i.icon}</span>
              </div>
              <h3 className="mt-4 text-lg font-semibold">{i.title}</h3>
              <p className="mt-2 text-sm text-white/70 leading-relaxed">
                {i.text}
              </p>
            </div>
          ))}
        </div>
      </section>
    );
  }
  
  export default MainContent;