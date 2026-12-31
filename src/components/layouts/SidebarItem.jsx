import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

// Sidebar navigation item, highlighted on its own page and the pages under it
const SidebarItem = ({ href, label, isCollapsed, icon }) => {
  return (
    <li>
      <NavLink
        to={href}
        aria-label={label}
        title={isCollapsed ? label : undefined}
        className={({ isActive }) =>
          `flex items-center border-y-2 py-2.5 px-4 hover:bg-white transition ${
            isActive ? "border-gray-300 bg-white" : "border-transparent"
          }`
        }
      >
        <FontAwesomeIcon icon={icon} />
        {/* Label, hidden if sidebar is collapsed */}
        {!isCollapsed && (
          <span className="ml-4 text-base font-medium leading-tight text-black text-nowrap">
            {label}
          </span>
        )}
      </NavLink>
    </li>
  );
};

export default SidebarItem;
