import { Outlet } from "react-router-dom";
import Header from "../header/Header";
import Footer from "../home/Footer";

export default function PublicLayout() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Header />
      <div className="pt-16">
        <Outlet />
        <Footer />
      </div>
    </div>
  );
}