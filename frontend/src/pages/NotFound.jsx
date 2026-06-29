import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-4 text-center">
      <div className="max-w-md w-full bg-slate-surface border border-slate-200 rounded-2xl p-8 shadow-xl shadow-navy/5">
        <h1 className="text-7xl font-extrabold tracking-tight text-electric mb-2">
          404
        </h1>
        <h2 className="text-2xl font-bold tracking-tight text-navy mb-4">
          Page Not Found
        </h2>
        <p className="text-sm text-slate-body leading-relaxed mb-8">
          The page you are looking for doesn't exist or has been moved.
        </p>
        <Link
          to="/"
          className="w-full bg-navy hover:bg-navy-dark text-white font-semibold px-6 py-3 rounded-lg text-sm transition-colors cursor-pointer shadow-md shadow-navy/10"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
