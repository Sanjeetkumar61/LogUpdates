import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import BlogForm from "../components/BlogForm"; // Standard path to your component
import Loader from "../components/Loader";
import { createBlog } from "../services/blogServices";

const AddBlog = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleBlogSubmit = async (formData) => {
    setLoading(true);
    try {
      await createBlog(formData);
      toast.success("Blog published successfully!");
      navigate("/"); 
    } catch (err) {
      console.error(err);
      toast.error(
        err.response?.data?.error || "Failed to create your blog post.",
      );
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen bg-white">
      <BlogForm onSubmit={handleBlogSubmit} />
    </div>
  );
};

export default AddBlog;
