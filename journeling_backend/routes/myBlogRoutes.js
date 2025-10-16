const express = require("express");
const { validateTokenMiddleware } = require("../middleware/AuthMiddleware");
const { getMyBlogs, createMyBlog, updateExistingBlog, deleteExsistingBlog } = require("../controller/myBlogController");

const router = express.Router();

// 🟢 Public routes
router.get("/", validateTokenMiddleware, getMyBlogs);           // GET /api/myBlogs/ => fetch all blogs for logged-in user
router.post("/", validateTokenMiddleware, createMyBlog);         // POST /api/myBlogs/ => create a new blog
router.put("/:id", validateTokenMiddleware, updateExistingBlog);       // PUT /api/myBlogs/:id => update a blog by id
router.delete("/:id", validateTokenMiddleware, deleteExsistingBlog);

module.exports = router;