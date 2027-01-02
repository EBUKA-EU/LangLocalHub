import { Suspense, useEffect } from "react";
import { Outlet } from "react-router-dom";
import { wakeServer } from "../../api/apiClient";
import Header from "../header/Header";
import Footer from "../home/Footer";

// Layout for all public-facing pages (not admin)
export default function PublicLayout() {
  // The homepage, login and registration load no data, so wake the server here
  useEffect(wakeServer, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Header />
      <div className="pt-16">
        {/* Render the current route's component */}
        <Suspense fallback={<div className="min-h-screen" />}>
          <Outlet />
        </Suspense>
        <Footer />
      </div>
    </div>
  );
}
