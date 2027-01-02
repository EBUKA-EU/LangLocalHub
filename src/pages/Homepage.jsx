// Homepage component for the public site
import Hero from "../components/home/Hero";
import MainContent from "../components/home/MainContent";
import { usePageTitle } from "./usePageTitle";

export default function Homepage() {
  usePageTitle();
  return (
    // Main container with background and text color
    <main className="min-h-screen bg-slate-950 text-white">
      {/* Hero section with introduction and access levels */}
      <Hero />
      {/* Main content with feature cards */}
      <MainContent />
    </main>
  );
}
