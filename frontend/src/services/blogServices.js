import api from "./api";

export const getAllBlogs = async () => {
  try {
    const response = await api.get("/blog");
    return response.data.blogs;

  } catch (error) {
    res.error("Not Availabale Blogs")

  }
};


export const getBlogDetails = async (id) => {
  try {
    const response = await api.get(`/blog/${id}`);

    return response.data;
  } catch (error) {
    console.error("Error fetching complete blog data cluster packet:", error);
    throw error;
  }
};

export const createBlog = async (blogFormData) => {
  const response = await api.post("/blog", blogFormData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
};

export const addComment = async (blogId, commentContent) => {
  const response = await api.post(`/blog/comment/${blogId}`, { content: commentContent });
  return response.data;
};


export const searchBlogs = async (keyword) => {
  try {
    const response = await api.get(`/blog/search/query?q=${encodeURIComponent(keyword)}`);
    return response.data;
  } catch (error) {
    console.error("Error executing database log text search:", error);
    throw error;
  }
};