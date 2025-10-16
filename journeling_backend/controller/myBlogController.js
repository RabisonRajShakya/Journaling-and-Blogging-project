// importing blog model
const Blog = require("../model/blogModel");
// const User = require("../model/userModel");

// fetching all blogs for the authenticated user
const getMyBlogs = async (req, res) => {
	try {
		const userId = req.user.id; // assuming user ID is stored in req.user after authentication
		const blogs = await Blog.find({ author: userId }).sort({ createdAt: -1 });
		res.status(200).json(blogs);
	} catch (error) {
		console.error("Error fetching blogs:", error);
		res.status(500).json({ message: "Server error while fetching blogs" });
	}
};
// creating a new blog post
const createMyBlog = async (req, res) => {
	try {
		const userId = req.user.id;
		const { title, content, category, tags, status } = req.body;

		const newBlog = new Blog({
			title,
			content,
			category,
			tags,
			status: status || "draft",
			author: userId,
		});

		const savedBlog = await newBlog.save();
		res.status(201).json(savedBlog);
	} catch (error) {
		console.error("Error creating blog:", error);
		res.status(500).json({ message: "Server error while creating blog" });
	}
};
// updating an existing blog post
const updateExistingBlog = async (req, res) => {
	try {
		const blogId = req.params.id;
		const userId = req.user.id;
		const { title, content, category, tags, status } = req.body;

		const blog = await Blog.findOne({ _id: blogId, author: userId });
		if (!blog) {
			return res.status(404).json({ message: "Blog not found or not authorized" });
		}

		blog.title = title ?? blog.title;
		blog.content = content ?? blog.content;
		blog.category = category ?? blog.category;
		blog.tags = tags ?? blog.tags;
		blog.status = status ?? blog.status;

		const updatedBlog = await blog.save();
		res.status(200).json(updatedBlog);
	} catch (error) {
		console.error("Error updating blog:", error);
		res.status(500).json({ message: "Server error while updating blog" });
	}
};
// deleting a blog post
const deleteExsistingBlog = async (req, res) => {
	try {
		const blogId = req.params.id;
		const userId = req.user.id;

		const blog = await Blog.findOneAndDelete({ _id: blogId, author: userId });
		if (!blog) {
			return res.status(404).json({ message: "Blog not found or not authorized" });
		}

		res.status(200).json({ message: "Blog deleted successfully" });
	} catch (error) {
		console.error("Error deleting blog:", error);
		res.status(500).json({ message: "Server error while deleting blog" });
	}
};
module.exports = {
	getMyBlogs,
	createMyBlog,
	updateExistingBlog,
	deleteExsistingBlog,
};
