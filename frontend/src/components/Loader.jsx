import React from "react";

const Loader = () => {
  return (
    <div className="flex items-center justify-center min-h-[400px] w-full bg-white">
      <div className="flex flex-col items-center gap-3">
        <div className="relative w-12 h-12">
          <div className="absolute inset-0 rounded-full border-4 border-slate-100"></div>
          <div className="absolute inset-0 rounded-full border-4 border-electric border-t-transparent animate-spin"></div>
        </div>
        <span className="text-xs font-bold uppercase tracking-wider text-slate-muted animate-pulse">
          Loading updates...
        </span>
      </div>
    </div>
  );
};

export default Loader;
