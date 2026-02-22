import Hero from "../components/home/Hero";
import MainContent from "../components/home/MainContent";
import Footer from "../components/home/Footer";

export default function Homepage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="pt-16">
        <Hero />
        <MainContent />
        <Footer />
      </div>
    </main>
  );
}