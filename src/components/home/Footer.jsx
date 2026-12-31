// Footer for the public site
function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="mx-auto max-w-7xl px-4 text-sm text-white/60 sm:px-6">
        © {new Date().getFullYear()} LangLocalHub. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
