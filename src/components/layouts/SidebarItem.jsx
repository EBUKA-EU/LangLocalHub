import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

// Sidebar navigation item, highlighted on its own page and the pages under it
const SidebarItem = ({ href, label, isCollapsed, icon }) => {
  return (
    <li className="flex-1">
      <NavLink
        to={href}
        aria-label={label}
        title={isCollapsed ? label : undefined}
        className={({ isActive }) =>
          `flex items-center justify-center border-b-2 py-2.5 px-4 lg:justify-start lg:border-t-2 hover:bg-white transition ${
            isActive
              ? "border-blue-600 bg-white lg:border-gray-300"
              : "border-transparent"
          }`
        }
      >
        <FontAwesomeIcon icon={icon} />
        {/* Label, hidden if sidebar is collapsed; tabs always show it */}
        <span
          className={`ml-2 text-base font-medium leading-tight text-black text-nowrap lg:ml-4 ${
            isCollapsed ? "lg:hidden" : ""
          }`}
        >
          {label}
        </span>
      </NavLink>
    </li>
  );
};

export default SidebarItem;
