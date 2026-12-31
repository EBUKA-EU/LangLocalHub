import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBell, faUser, faCaretDown } from "@fortawesome/free-solid-svg-icons";
import { useAuthContext } from "../../context/AuthContext";
import { Link } from "react-router-dom";

// Top navigation bar for the admin dashboard
const Navbar = () => {
  // State for user and notification dropdowns
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isNotificationDropdownOpen, setIsNotificationDropdownOpen] =
    useState(false);

  // Get authentication state and user info from context
  const { isAuthenticated, user, logout } = useAuthContext();

  // Toggle user dropdown
  const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);
  // Toggle notification dropdown
  const toggleNotificationDropdown = () =>
    setIsNotificationDropdownOpen(!isNotificationDropdownOpen);

  return (
    <header className="w-full bg-white shadow p-4 sticky z-1">
      <nav className="flex justify-between items-center">
        {/* Logo and system name */}
        <div className="text-2xl font-bold flex gap-2 items-center">
          <div className="w-10 h-10 bg-black/10 rounded-full" />
          Dashboard
        </div>

        {/* Authenticated: show name, icons, and dropdown */}
        {isAuthenticated ? (
          <div className="flex items-center space-x-6">
            {/* Search input (hidden on mobile) */}
            <input
              type="text"
              placeholder="Search"
              className="hidden md:block px-3 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring focus:border-black-300 transition-all duration-300"
            />

            {/* Notification icon and dropdown */}
            <div className="relative flex items-center">
              <button
                className="h-8 w-6 text-gray-500"
                onClick={toggleNotificationDropdown}
              >
                <FontAwesomeIcon icon={faBell} />
                <span className="absolute top-0 right-0 bg-black text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                  2
                </span>
              </button>
              {/* Notification dropdown (shown if open) */}
              {isNotificationDropdownOpen && (
                <div className="absolute top-8 right-0 mt-4 z-2 w-96 bg-white rounded-xl shadow flex-col justify-start items-start inline-flex">
                  {/* Notification dropdown content here */}
                </div>
              )}
            </div>

            {/* Dropdown for profile */}
            <div className="relative">
              <button
                className="flex items-center space-x-2"
                onClick={toggleDropdown}
              >
                <FontAwesomeIcon icon={faUser} />
                <span className="hidden md:block font-medium">
                  {user?.name || "User"}
                </span>
                <FontAwesomeIcon icon={faCaretDown} />
              </button>

              {isDropdownOpen && (
                <div className="absolute right-0 mt-4 w-48 bg-white shadow-md rounded-md z-10">
                  <ul className="py-2">
                    <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                      Profile
                    </li>
                    <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                      Settings
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => logout()}
                        className="w-full px-4 py-2 text-left hover:bg-gray-100 cursor-pointer"
                      >
                        Logout
                      </button>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          </div>
        ) : (
          // Not authenticated: show login and register buttons, User placeholder, no bell
          <div className="flex items-center space-x-4">
            <FontAwesomeIcon icon={faUser} className="text-gray-400 text-xl" />
            <span className="font-medium text-gray-600">User</span>
            <Link
              to={"/admin/home/login"}
              className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors duration-300"
            >
              Login
            </Link>
            <Link
              to={"/admin/home/register"}
              className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors duration-300"
            >
              Register
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
