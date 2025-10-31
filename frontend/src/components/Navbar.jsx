import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRightOnRectangleIcon,
  MagnifyingGlassIcon,
  UserCircleIcon,
} from "@heroicons/react/24/outline";

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("devboard_token");
    navigate("/login");
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-gradient-to-r from-[#0f172a]/70 to-[#1e1b4b]/70 backdrop-blur-md px-6 md:px-10 py-4 shadow-[0_2px_10px_rgba(0,0,0,0.2)]">
      <div className="flex items-center justify-between">
        {/* Brand (aligned fully left) */}
        <Link
          to="/dashboard"
          className="text-2xl font-extrabold tracking-tight text-indigo-400 hover:text-indigo-300 transition-all select-none"
        >
          DevBoard
        </Link>

        {/* Right Icons (flush to right) */}
        <div className="flex items-center space-x-3">
          <Link
            to="/search"
            title="Search"
            className="p-2 rounded-full bg-white/5 hover:bg-indigo-500/20 hover:scale-105 transition-all duration-200"
          >
            <MagnifyingGlassIcon className="h-5 w-5 text-indigo-200" />
          </Link>
          <button
            onClick={handleLogout}
            title="Logout"
            className="p-2 rounded-full bg-white/5 hover:bg-red-500/20 hover:scale-105 transition-all duration-200"
          >
            <ArrowRightOnRectangleIcon className="h-5 w-5 text-indigo-200" />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;