// Sidebar component for homepage or dashboard
export default function Sidebar({ children }) {
  return (
    <div
      className="
          w-[64px]
          hover:w-[256px]
          transition-all duration-300
          max-md:translate-x-[-100%]
          fixed left-0 top-0 h-screen
          bg-gray-900 text-white
          overflow-hidden
        "
    >
      {/* Sidebar content (passed as children) */}
      {children}
    </div>
  );
}
