import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import logo from "../assets/favicon.svg";

const Navbar = () => {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    setIsDropdownOpen(false);
    setIsOpen(false);
    navigate("/login");
  };

  const isActive = (path) => location.pathname === path;

  const getUserName = () => {
    if (!user) return "";

    const searchUser = user.user || user.data?.user || user.data || user;

    if (searchUser.fullName) return searchUser.fullName;
    if (searchUser.name) return searchUser.name;
    if (searchUser.username) return searchUser.username;
    if (searchUser.displayName) return searchUser.displayName;
    if (searchUser.email) return searchUser.email.split("@")[0];

    return "User";
  };

  return (
    <nav className="bg-navy border-b border-slate-800 shadow-lg sticky top-0 z-50 w-full">
      <div className="max-w-7xl mx-auto h-16 flex items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="flex items-center gap-1.5 select-none transform hover:scale-[1.02] transition-transform"
        >
          <img
            src={logo}
            alt="logUpdates Logo"
            className="w-12 h-12 object-contain pt-1"
          />
          <span className="text-3xl font-black tracking-tight text-white">
            log<span className="text-electric">Updates</span>
          </span>
          <div className="w-2 h-2 rounded-full bg-electric animate-pulse mt-4"></div>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link
            to="/"
            className={`text-sm font-semibold tracking-wide transition-colors ${
              isActive("/") ? "text-electric" : "text-white hover:text-electric"
            }`}
          >
            Home
          </Link>

          {user ? (
            <>
              <Link
                to="/add-blog"
                className={`text-sm font-medium tracking-wide transition-colors ${
                  isActive("/add-blog")
                    ? "text-electric"
                    : "text-white hover:text-electric"
                }`}
              >
                Add Blogs
              </Link>

              <div className="relative">
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="text-white hover:text-electric text-sm font-semibold tracking-wide transition-colors cursor-pointer flex items-center gap-1 focus:outline-none"
                >
                  {getUserName()}
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                {isDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white border border-slate-200 rounded-lg shadow-xl py-1 z-50">
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer font-medium"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <Link
                to="/signup"
                className={`text-sm font-medium tracking-wide transition-colors ${
                  isActive("/signup")
                    ? "text-electric"
                    : "text-slate-muted hover:text-white"
                }`}
              >
                Create Account
              </Link>
              <Link
                to="/login"
                className={`text-sm font-medium tracking-wide transition-colors ${
                  isActive("/login")
                    ? "text-electric"
                    : "text-slate-muted hover:text-white"
                }`}
              >
                Signin
              </Link>
            </>
          )}
        </div>

        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-slate-muted hover:text-white p-1 focus:outline-none"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-navy-dark border-t border-slate-800">
          <div className="px-4 pt-2 pb-6 space-y-3 flex flex-col">
            <Link
              to="/"
              onClick={() => setIsOpen(false)}
              className={`py-2 font-semibold text-sm transition-colors ${
                isActive("/")
                  ? "text-electric"
                  : "text-white hover:text-electric"
              }`}
            >
              Home
            </Link>
            {user ? (
              <>
                <Link
                  to="/add-blog"
                  onClick={() => setIsOpen(false)}
                  className={`py-2 font-medium text-sm transition-colors ${
                    isActive("/add-blog")
                      ? "text-electric"
                      : "text-slate-muted hover:text-white"
                  }`}
                >
                  Add Blogs
                </Link>
                <div className="text-white text-sm font-bold uppercase tracking-wider pt-2 border-t border-slate-800 px-2">
                  {getUserName()}
                </div>
                <button
                  onClick={handleLogout}
                  className="text-slate-muted hover:text-white text-left py-2 font-medium text-sm cursor-pointer"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/signup"
                  onClick={() => setIsOpen(false)}
                  className={`py-2 font-medium text-sm transition-colors ${
                    isActive("/signup")
                      ? "text-electric"
                      : "text-slate-muted hover:text-white"
                  }`}
                >
                  Create Account
                </Link>
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className={`py-2 font-medium text-sm transition-colors ${
                    isActive("/login")
                      ? "text-electric"
                      : "text-slate-muted hover:text-white"
                  }`}
                >
                  Signin
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
