import React, { useState } from "react";

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(query.trim());
  };

  const handleInputChange = (e) => {
    const val = e.target.value;
    setQuery(val);
    onSearch(val.trim());
  };

  return (
    <div className="sticky top-16 left-0 right-0 z-30 w-full bg-white/95 backdrop-blur-sm py-4 border-b border-slate-100 mb-8">
      <form
        onSubmit={handleSubmit}
        className="max-w-md mx-auto flex gap-2 px-4 sm:px-6 lg:px-8"
      >
        <div className="relative flex-1">
          <input
            required
            type="text"
            value={query}
            onChange={handleInputChange}
            placeholder="Type to search logs instantly..."
            className="w-full px-4 py-2.5 pl-10 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-[#00d2ff] text-slate-800 transition-colors shadow-sm bg-white"
          />
          <div className="absolute left-3.5 top-3.5 text-slate-400 pointer-events-none">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
        </div>
        <button
          type="submit"
          className="bg-[#031124] hover:bg-slate-800 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-sm shrink-0 cursor-pointer"
        >
          Search
        </button>
      </form>
    </div>
  );
};

export default SearchBar;
