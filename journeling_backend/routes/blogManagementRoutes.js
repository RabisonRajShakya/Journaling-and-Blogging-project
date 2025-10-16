const express = require("express");
const { validateTokenMiddleware } = require("../middleware/AuthMiddleware");
const { getAllBlogs, getBlogById, createBlog, updateBlog, deleteBlog } = require("../controller/blogManagementController");

const router = express.Router();

// Public route: get all blogs
router.get("/", getAllBlogs);

// Apply authentication middleware for all routes below
router.use(validateTokenMiddleware);

// Protected routes (admin only)
router.get("/:id", getBlogById); // Get single blog by ID
router.post("/", createBlog); // Create new blog
router.put("/:id", updateBlog); // Update blog by ID
router.delete("/:id", deleteBlog); // Delete blog by ID

module.exports = router;
