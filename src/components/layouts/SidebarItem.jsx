import { Link, useLocation } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

// Sidebar navigation item component
const SidebarItem = ({ href, label, isCollapsed, icon }) => {
  const location = useLocation();
  // Determine if this item is the active route
  const isActive = location.pathname === href;

  return (
    <li className="group">
      <Link
        to={href}
        className={`flex items-center py-2.5 px-4 hover:bg-white transition ${
          isActive ? "bg-white border-y-2 border-black-500" : ""
        }`}
      >
        {/* Icon for the sidebar item */}
        <FontAwesomeIcon icon={icon} />
        {/* Label, hidden if sidebar is collapsed */}
        <span
          className={`text-black text-base font-medium leading-tight ml-4 text-nowrap ${
            isCollapsed ? "hidden" : "block"
          }`}
        >
          {label}
        </span>
      </Link>
    </li>
  );
};

export default SidebarItem;
