const Blog = require("../model/blogModel");

// Getting all blogs
const getBlogs = async (req, res) => {
	const blogs = await Blog.find().populate("author", "name role");
	res.json(blogs);
};

// Creating a new blog
const createBlog = async (req, res) => {
	const { title, content } = req.body;
	const blog = new Blog({ title, content, author: req.user.id });
	await blog.save();
	res.status(201).json(blog);
};
// Update a blog
const updateBlog = async (req, res, next) => {
	const blog = await Blog.findById(req.params.id);
	if (!blog) return res.status(404).json({ message: "Blog not found" });

	// Only admin or professional can edit
	if (req.user.role !== "admin" && blog.author.toString() !== req.user._id.toString()) {
		return res.status(403).json({ message: "Unauthorized" });
	}

	blog.title = req.body.title || blog.title;
	blog.content = req.body.content || blog.content;
	await blog.save();
	res.json(blog);
};

// Delete a blog
const deleteBlog = async (req, res, next) => {
	const blog = await Blog.findById(req.params.id);
	if (!blog) return res.status(404).json({ message: "Blog not found" });

	// Only admin or professional can delete
	if (req.user.role !== "admin" && blog.author.toString() !== req.user._id.toString()) {
		return res.status(403).json({ message: "Unauthorized" });
	}
	await blog.deleteOne();
	res.json({ message: "Blog has been deleted successfully" });
};

module.exports = { getBlogs, createBlog, updateBlog, deleteBlog };
