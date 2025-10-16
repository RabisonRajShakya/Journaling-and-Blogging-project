const express = require("express");
const { validateTokenMiddleware } = require("../middleware/AuthMiddleware");
const { getBlogs, createBlog, updateBlog, deleteBlog } = require("../controller/blogController");

const router = express.Router();

// Public route: fetch blogs
router.get("/", getBlogs);

// Protected routes: create, update, delete blogs
router.post("/", validateTokenMiddleware, createBlog);
router.put("/:id", validateTokenMiddleware, updateBlog);
router.delete("/:id", validateTokenMiddleware, deleteBlog);

module.exports = router;
