import React from "react";

const CommentList = ({ comments = [] }) => {
  return (
    <div className="space-y-4 w-full">
      {comments.map((comment) => (
        <div
          key={comment._id}
          className="flex gap-4 p-4 rounded-xl border border-slate-100 bg-white shadow-sm"
        >
          <img
            src={comment.createdBy?.profileImageUrl}
            alt={comment.createdBy?.fullName}
            className="w-9 h-9 rounded-full object-cover border border-slate-200"
          />
          <div className="flex-1">
            <div className="text-sm font-bold text-navy mb-1">
              {comment.createdBy?.fullName}
            </div>
            <div className="text-sm text-slate-body whitespace-pre-wrap font-sans">
              {comment.content}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CommentList;
