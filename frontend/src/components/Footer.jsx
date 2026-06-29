import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/favicon.svg";

const Footer = () => {
  return (
    <footer className="bg-[#031124] border-t border-slate-800 text-slate-400 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link
            to="/"
            className="flex items-center gap-2 select-none transform hover:scale-[1.01] transition-transform"
          >
            <img
              src={logo}
              alt="logUpdates Logo"
              className="w-5 h-5 object-contain"
            />
            <span className="text-lg font-black tracking-tight text-white">
              log<span className="text-[#00d2ff]">Updates</span>
            </span>
            <span className="text-xs pt-1">A Blogging Website.</span>
          </Link>

          <p className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} logUpdates. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
