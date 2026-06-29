import path from "path"
import express from "express"
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import "dotenv/config";
import cors from "cors";
import connectDb from "./config/db.js";
import userRoute from "./routes/user.js"
import blogRoute from "./routes/blog.js"
import checkForAuthenticationCookie from "./middleware/authentication.js";
import Blog from "./models/blog.js"

const app = express()

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: false }))
app.use(cookieParser())
app.use(checkForAuthenticationCookie("token"))
app.use(express.static(path.resolve("./public")))

app.use(express.static(path.resolve("./public")));

const PORT = process.env.PORT || 8000;
connectDb()

app.get("/", async (req, res) => {
  try {
    const allBlogs = await Blog.find({});

    return res.status(200).json({
      success: true,
      blogs: allBlogs,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch blogs",
      error: error.message,
    });
  }
});

app.use((err, req, res, next) => {
  console.error("Global Error:", err.message);
  res.status(500).json({ success: false, message: err.message });
});

app.use("/user", userRoute)
app.use("/blog", blogRoute)

app.listen(PORT, () => {
  console.log(`Server is running on PORT ${PORT}`);
})

