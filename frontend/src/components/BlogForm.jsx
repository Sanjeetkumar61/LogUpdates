import React, { useState } from "react";

const BlogForm = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    title: "",
    body: "",
    coverImage: null,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setFormData((prev) => ({ ...prev, coverImage: e.target.files[0] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append("title", formData.title);
    data.append("body", formData.body);
    if (formData.coverImage) {
      data.append("cover-image", formData.coverImage);
    }
    onSubmit(data);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-white flex items-center justify-center p-6">
      <div className="w-full max-w-2xl bg-slate-surface border border-slate-200/80 rounded-2xl p-8 shadow-xl shadow-navy/5 transform -translate-y-4">
        <form onSubmit={handleSubmit} className="space-y-5">
          <h1 className="text-3xl font-extrabold tracking-tight mb-6 text-center text-navy">
            Add New Blog
          </h1>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="cover-image"
              className="text-xs font-bold uppercase tracking-wider text-slate-muted"
            >
              Cover Image
            </label>
            <input
              type="file"
              id="cover-image"
              name="cover-image"
              onChange={handleFileChange}
              className="w-full bg-white border border-slate-200 rounded-lg px-4 py-2.5 text-sm text-slate-body file:mr-4 file:py-1 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-navy file:text-white hover:file:bg-navy-dark file:cursor-pointer focus:outline-none focus:border-electric transition-colors"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="title"
              className="text-xs font-bold uppercase tracking-wider text-slate-muted"
            >
              Title
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter blog title"
              className="w-full bg-white border border-slate-200 rounded-lg px-4 py-2.5 text-sm text-slate-body focus:outline-none focus:border-electric transition-colors"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="body"
              className="text-xs font-bold uppercase tracking-wider text-slate-muted"
            >
              Body
            </label>
            <textarea
              id="body"
              name="body"
              rows="8"
              value={formData.body}
              onChange={handleChange}
              placeholder="Write your article copy here..."
              className="w-full bg-white border border-slate-200 rounded-lg px-4 py-2.5 text-sm text-slate-body focus:outline-none focus:border-electric transition-colors resize-y min-h-[150px]"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full mt-2 bg-navy hover:bg-navy-dark text-white font-semibold py-3 rounded-lg text-sm transition-colors cursor-pointer shadow-md shadow-navy/10"
          >
            Publish Blog
          </button>
        </form>
      </div>
    </div>
  );
};

export default BlogForm;
