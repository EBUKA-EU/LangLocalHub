export default function Homepage() {
    return (
      <main className="min-h-screen bg-slate-950 text-white">
        {/* top padding for fixed header */}
        <div className="pt-16">
          <Hero />
          <MainContent />
          <Footer />
        </div>
      </main>
    );
  }