import React, { useState } from "react";

const CommentForm = ({ onSubmit }) => {
  const [comment, setComment] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    onSubmit(comment);
    setComment("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-3 bg-slate-surface p-5 rounded-xl border border-slate-200/60"
    >
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="comment"
          className="text-xs font-bold uppercase tracking-wider text-slate-muted"
        >
          Join the conversation
        </label>
        <input
          type="text"
          id="comment"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Enter your comments"
          className="w-full bg-white border border-slate-200 rounded-lg px-4 py-2.5 text-sm text-slate-body focus:outline-none focus:border-electric transition-colors"
        />
      </div>
      <button
        type="submit"
        className="bg-navy hover:bg-navy-dark text-white font-semibold px-5 py-2 rounded-lg text-sm transition-colors cursor-pointer shadow-sm"
      >
        Submit
      </button>
    </form>
  );
};

export default CommentForm;
