import React from "react";
import { Link, useLocation } from "react-router-dom";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/timer", label: "Timer" },
  { to: "/about", label: "About" },
];

const Navbar = () => {
  const location = useLocation();
  return (
    <nav className="w-full flex justify-center py-4 px-2 bg-white/90 shadow-md rounded-b-2xl sticky top-0 z-30">
      <div className="w-full max-w-4xl flex items-center justify-between">
        {/* Logo / App Name */}
        <div className="flex items-center gap-2 text-2xl font-extrabold text-indigo-600 select-none">
          <span role="img" aria-label="books">
            📚
          </span>
          Study Planner
        </div>
        {/* Nav Links */}
        <div className="flex gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`px-3 py-1 rounded-full font-semibold transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-200 text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 ${
                location.pathname === link.to
                  ? "bg-indigo-100 text-indigo-600"
                  : ""
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
