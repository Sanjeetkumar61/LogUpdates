import { Router } from "express";
import multer from "multer";
import path from "path";
import Blog from "../models/blog.js";
import User from "../models/user.js";
import Comment from "../models/comment.js";

const router = Router();

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.resolve("./public/uploads"));
  },
  filename: function (req, file, cb) {
    const fileName = `${Date.now()}-${file.originalname}`;
    cb(null, fileName);
  },
});

const upload = multer({ storage });


router.get("/", async (req, res) => {
  try {
    const blogs = await Blog.find({})
      .populate({ path: "createdBy", select: "fullName email", strictPopulate: false })
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      blogs: blogs || []
    });
  } catch (error) {
    console.error("Backend error serving blogs line:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
      blogs: []
    });
  }
});


router.get("/:id", async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id).populate({
      path: "createdBy",
      select: "fullName email",
      strictPopulate: false
    });

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found",
      });
    }

    const comments = await Comment.find({ blogId: req.params.id })
      .populate({ path: "createdBy", select: "fullName email" })
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      blog,
      comments: comments || []
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});


router.post("/", upload.single("cover-image"), async (req, res) => {
  try {
    const { title, body } = req.body;

    if (!title || !body) {
      return res.status(400).json({
        success: false,
        message: "Title and Body are required",
      });
    }

    const userId = req.user?._id || req.body.createdBy || null;

    const blog = await Blog.create({
      title,
      body,
      createdBy: userId,
      coverImageURL: req.file ? `/uploads/${req.file.filename}` : "",
    });

    return res.status(201).json({
      success: true,
      message: "Blog created successfully",
      blog,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

router.post("/comment/:blogId", async (req, res) => {
  try {
    const { content } = req.body;


    const userId = req.user?._id || req.body.createdBy;

    if (!content || !content.trim()) {
      return res.status(400).json({
        success: false,
        message: "Comment text cannot be empty",
      });
    }

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "You must be signed in to submit comments",
      });
    }

    const comment = await Comment.create({
      content: content.trim(),
      blogId: req.params.blogId,
      createdBy: userId,
    });


    const populatedComment = await comment.populate({
      path: "createdBy",
      select: "fullName email",
    });

    return res.status(201).json({
      success: true,
      message: "Comment added successfully",
      comment: populatedComment,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});


router.get("/search/query", async (req, res) => {
  try {
    const keyword = req.query.q;
    let query = {};

    if (keyword && keyword.trim() !== "") {
      query = {
        $or: [
          { title: { $regex: keyword.trim(), $options: "i" } }, 
          { body: { $regex: keyword.trim(), $options: "i" } }   
        ]
      };
    }

    const matchedBlogs = await Blog.find(query)
      .populate({ path: "createdBy", select: "fullName email", strictPopulate: false })
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      blogs: matchedBlogs || []
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

export default router;