// Footer for the public site, includes copyright and links
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {/* Copyright notice */}
        <div className="text-sm text-white/60">
          © {new Date().getFullYear()} LangLocalHub. All rights reserved.
        </div>
        {/* Privacy and Terms links */}
        <div className="flex gap-4 text-sm">
          <Link
            className="text-white/60 hover:text-white transition"
            to="/privacy"
          >
            Privacy
          </Link>
          <Link
            className="text-white/60 hover:text-white transition"
            to="/terms"
          >
            Terms
          </Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
