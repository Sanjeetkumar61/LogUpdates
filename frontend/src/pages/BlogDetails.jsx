import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getBlogDetails, addComment } from "../services/blogServices";
import { useAuth } from "../context/AuthContext";
import Loader from "../components/Loader";

const BlogDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();

  const [blog, setBlog] = useState(null);
  const [comments, setComments] = useState([]);
  const [commentContent, setCommentContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!id) return;

    getBlogDetails(id)
      .then((res) => {
        if (res) {
          setBlog(res.blog || res);
          setComments(res.comments || []);
        } else {
          setError(true);
        }
      })
      .catch((err) => {
        console.error("Error retrieving blog details:", err);
        setError(true);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!commentContent.trim() || submitting) return;

    setSubmitting(true);
    try {
      const res = await addComment(id, commentContent);
      if (res && res.comment) {
        setComments((prev) => [res.comment, ...prev]);
        setCommentContent("");
      }
    } catch (err) {
      console.error("Failed to post comment:", err);
      alert("Error posting comment. Ensure you are signed in.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loader />;

  if (error || !blog) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#1e2530] px-4 text-white">
        <p className="text-red-400 font-medium text-sm mb-4">
          Could not retrieve blog entry details.
        </p>
        <Link
          to="/"
          className="text-sm font-semibold bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          Back to Feed
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white py-10">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-blue-600 transition-colors mb-6"
        >
          &larr; Back to Articles
        </Link>

        {blog.coverImageURL && (
          <img
            src={`http://localhost:8000${blog.coverImageURL}`}
            alt={blog.title}
            className="w-full h-64 md:h-96 object-cover rounded-2xl shadow-md mb-8"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src =
                "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800";
            }}
          />
        )}

        <h1 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight mb-4">
          {blog.title}
        </h1>

        {blog.createdBy && (
          <div className="flex items-center gap-3 mb-8 pb-6 border-b border-slate-100">
            <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-blue-600 font-bold uppercase text-sm">
              {blog.createdBy.fullName?.substring(0, 2) || "U"}
            </div>
            <div>
              <p className="text-sm font-bold text-slate-800">
                {blog.createdBy.fullName || "Anonymous Author"}
              </p>
              <p className="text-xs text-slate-400">
                Published on {new Date(blog.createdAt).toLocaleDateString()}
              </p>
            </div>
          </div>
        )}

        <div className="text-slate-700 leading-relaxed whitespace-pre-wrap text-base mb-12">
          {blog.body}
        </div>

        <div className="border-t border-slate-200 pt-8 mt-12">
          <h3 className="text-xl font-bold text-slate-900 mb-6">
            Discussion ({comments.length})
          </h3>

          {user ? (
            <form onSubmit={handleCommentSubmit} className="mb-8">
              <textarea
                value={commentContent}
                onChange={(e) => setCommentContent(e.target.value)}
                placeholder="Join the discussion, add deployment notes..."
                rows="3"
                className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-sm transition-all resize-none mb-3 text-slate-800"
                required
              />
              <button
                type="submit"
                disabled={submitting}
                className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-5 py-2 rounded-lg text-sm font-semibold transition-colors shadow-sm cursor-pointer"
              >
                {submitting ? "Posting..." : "Post Comment"}
              </button>
            </form>
          ) : (
            <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 text-center mb-8">
              <p className="text-sm text-slate-500">
                You must be{" "}
                <Link
                  to="/login"
                  className="text-blue-600 font-bold hover:underline"
                >
                  logged in
                </Link>{" "}
                to share comments or deployment insights.
              </p>
            </div>
          )}

          <div className="space-y-4">
            {comments.length === 0 ? (
              <p className="text-sm text-slate-400 italic">
                No comments posted on this article timeline yet.
              </p>
            ) : (
              comments.map((comment) => (
                <div
                  key={comment._id}
                  className="bg-slate-50/50 border border-slate-100 rounded-xl p-4 flex gap-3"
                >
                  <div className="w-8 h-8 rounded-full bg-blue-100 text-green-700 flex items-center justify-center font-bold text-xl uppercase flex-shrink-0">
                    {comment.createdBy?.fullName?.substring(0, 1) || "U"}
                  </div>
                  <div className="flex-grow">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-xs font-bold text-slate-800">
                        {comment.createdBy?.fullName || "Deleted User"}
                      </span>
                      <span className="text-[10px] text-slate-400">
                        {new Date(comment.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 leading-normal whitespace-pre-wrap">
                      {comment.content}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogDetails;
