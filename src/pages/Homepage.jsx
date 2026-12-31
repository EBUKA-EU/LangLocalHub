// Homepage component for the public site
import Hero from "../components/home/Hero";
import MainContent from "../components/home/MainContent";

export default function Homepage() {
  return (
    // Main container with background and text color
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="pt-16">
        {/* Hero section with introduction and access levels */}
        <Hero />
        {/* Main content with feature cards */}
        <MainContent />
      </div>
    </main>
  );
}
