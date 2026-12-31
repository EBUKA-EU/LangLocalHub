import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser, faCaretDown } from "@fortawesome/free-solid-svg-icons";
import { useAuthContext } from "../../context/AuthContext";
import { Link } from "react-router-dom";

// Top navigation bar for the admin dashboard
const Navbar = () => {
  // State for the user dropdown
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // Get authentication state and user info from context
  const { isAuthenticated, user, logout } = useAuthContext();

  // Toggle user dropdown
  const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);

  return (
    <header className="w-full bg-white shadow p-4 sticky z-1">
      <nav className="flex justify-between items-center">
        {/* Logo and system name */}
        <div className="text-2xl font-bold flex gap-2 items-center">
          <div className="w-10 h-10 bg-black/10 rounded-full" />
          Dashboard
        </div>

        {/* Authenticated: show name and dropdown */}
        {isAuthenticated ? (
          <div className="flex items-center space-x-6">
            {/* User menu */}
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
          // Not authenticated: show login and register buttons and a User placeholder
          <div className="flex items-center space-x-4">
            <FontAwesomeIcon icon={faUser} className="text-gray-400 text-xl" />
            <span className="font-medium text-gray-600">User</span>
            <Link
              to={"/login"}
              className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors duration-300"
            >
              Login
            </Link>
            <Link
              to={"/register"}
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
