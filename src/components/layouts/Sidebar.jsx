import SidebarItem from "./SidebarItem";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useAuthContext } from "../../context/useAuthContext";
import {
  faUsers,
  faUserShield,
  faArrowLeft,
  faArrowRight,
} from "@fortawesome/free-solid-svg-icons";

// Dashboard navigation: a sidebar on large screens, tabs on phones and tablets
const Sidebar = ({ isCollapsed, toggleSidebar }) => {
  const { isAdmin } = useAuthContext();

  // List of sidebar navigation items
  const sidebarItems = [
    { href: "/admin/interpreters", label: "Interpreters", icon: faUsers },
    ...(isAdmin
      ? [{ href: "/admin/users", label: "Users", icon: faUserShield }]
      : []),
  ];

  return (
    <aside
      className={`${
        isCollapsed ? "lg:w-14" : "lg:w-48"
      } relative w-full shrink-0 bg-black/5 lg:h-full transition-all duration-300 ease-in-out`}
    >
      {/* Button to collapse/expand the sidebar, not needed for tabs */}
      <button
        type="button"
        onClick={toggleSidebar}
        aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        aria-expanded={!isCollapsed}
        className="absolute -right-2.5 top-0 w-6 h-6 hidden lg:flex justify-center items-center hover:bg-gray-300 rounded-full transition cursor-pointer focus:outline-none bg-gray-200"
      >
        {isCollapsed ? (
          <FontAwesomeIcon icon={faArrowRight} />
        ) : (
          <FontAwesomeIcon icon={faArrowLeft} />
        )}
      </button>

      {/* Sidebar Navigation */}
      <nav className="lg:mt-4">
        <ul className="flex lg:block">
          {sidebarItems.map((item) => (
            <SidebarItem
              key={item.href}
              href={item.href}
              label={item.label}
              isCollapsed={isCollapsed}
              icon={item.icon}
            />
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
