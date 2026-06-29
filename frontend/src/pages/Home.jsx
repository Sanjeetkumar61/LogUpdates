import React, { useEffect, useState } from "react";
import Loader from "../components/Loader";
import { getAllBlogs, searchBlogs } from "../services/blogServices";
import BlogCard from "../components/BlogCard";
import SearchBar from "../components/SearchBar";

const Home = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadInitialFeed = () => {
    getAllBlogs()
      .then((data) => {
        if (Array.isArray(data)) {
          setBlogs(data);
        } else if (data && Array.isArray(data.blogs)) {
          setBlogs(data.blogs);
        } else {
          setBlogs([]);
        }
      })
      .catch((err) => {
        console.error("Failed to fetch blogs on home page:", err);
        setBlogs([]);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    loadInitialFeed();
  }, []);

  const handleSearchAction = (searchTerm) => {
    if (!searchTerm) {
      loadInitialFeed();
      return;
    }

    

    searchBlogs(searchTerm)
      .then((data) => {
        if (data && Array.isArray(data.blogs)) {
          setBlogs(data.blogs);
        } else if (Array.isArray(data)) {
          setBlogs(data);
        } else {
          setBlogs([]);
        }
      })
      .catch((err) => {
        console.error("Search failed:", err);
      });
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen bg-white relative">
      <SearchBar onSearch={handleSearchAction} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        {!blogs || blogs.length === 0 ? (
          <div className="flex flex-col items-center justify-center min-h-[400px]">
            <p className="text-slate-500 text-sm font-medium mb-4">
              No matching blogs found.
            </p>
            <a
              href="/add-blog"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors"
            >
              Create First Blog Card
            </a>
          </div>
        ) : (
          <BlogCard blogs={blogs} />
        )}
      </div>
    </div>
  );
};

export default Home;
