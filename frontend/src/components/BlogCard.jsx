import React from "react";
import { Link } from "react-router-dom";

const BlogCard = ({ blogs }) => {
  const cleanBlogs = Array.isArray(blogs)
    ? blogs
    : blogs?.blogs && Array.isArray(blogs.blogs)
      ? blogs.blogs
      : [];

  if (cleanBlogs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] w-full">
        <p className="text-slate-muted text-sm font-medium">
          No blogs available yet.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {cleanBlogs.map((blog) => (
          <Link to={`/blog/${blog._id}`}>
            <div
              key={blog._id}
              className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-md flex flex-col hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <img
                src={
                  blog.coverImageURL
                    ? `http://localhost:8000${blog.coverImageURL}`
                    : "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=500"
                }
                alt={blog.title}
                className="w-full h-48 object-cover"
                onError={(e) => {
                  e.target.onError = null;
                  e.target.src =
                    "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=500";
                }}
              />

              <div className="p-5 flex flex-col flex-grow">
                <h3 className="text-lg font-bold text-navy line-clamp-2 mb-4 leading-snug">
                  {blog.title}
                </h3>

                <Link
                  to={`/blog/${blog._id}`}
                  className="w-full mt-auto bg-navy hover:bg-navy-dark text-white font-semibold py-2.5 rounded-lg text-sm transition-colors text-center shadow-sm block"
                >
                  View Blog
                </Link>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default BlogCard;
