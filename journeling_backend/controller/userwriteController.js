// importing the models
const Journal = require("../model/journelingModel");
const Blog = require("../model/blogModel");

//for journals Controller

// Creating a new
const createJournal = async (req, res) => {
	try {
		const { title, content, category, status } = req.body;
		const userId = req.user ? req.user._id : null;

		const newJournal = new Journal({
			title,
			content,
			category,
			status: status || "draft",
			user: userId,
		});
	} catch (error) {
		res.status(500).json({
			success: false,
			message: "Error creating journal",
			error: error.message,
		});
	}
};

// Getting all journals of a user
const getUserJournals = async (req, res) => {
	try {
		const userId = req.user ? req.user._id : null;
		const journals = await Journal.find({ user: userId });

		res.status(200).json({
			success: true,
			data: journals,
		});
	} catch (error) {
		res.status(500).json({
			success: false,
			message: "Error fetching journals",
			error: error.message,
		});
	}
};

// Updating a journal
const updateJournalController = async (req, res) => {
	try {
		const journalId = req.params;
		const { title, content, category, status } = req.body;

		const updated = await Journal.findByIdAndUpdate(id, { title, content, category, status }, { new: true });

		res.status(200).json({
			success: true,
			data: updated,
		});
	} catch (error) {
		res.status(500).json({
			success: false,
			message: "Error updating journal",
			error: error.message,
		});
	}
};

// Deleting  journal
const deleteJournalController = async (req, res) => {
	try {
		const { id } = req.params;
		await Journal.findByIdAndDelete(id);

		res.status(200).json({
			success: true,
			message: "Journal deleted successfully",
		});
	} catch (error) {
		res.status(500).json({
			success: false,
			message: "Error deleting journal",
			error: error.message,
		});
	}
};

// for blogs Controller
// Creating a new blog post
const createBlogController = async (req, res) => {
	try {
		const { title, content, tags, status } = req.body;
		const userId = req.user ? req.user.id : null;

		const newBlog = await Blog.create({
			title,
			content,
			tags,
			status: status || "draft",
			user: userId,
		});

		res.status(201).json({
			success: true,
			message: " New Blog post is created successfully",
			data: newBlog,
		});
	} catch (error) {
		res.status(500).json({
			success: false,
			message: "Error creating blog post",
			error: error.message,
		});
	}
};

// Getting all blogs of a user
const getUserBlogsController = async (req, res) => {
	try {
		const userId = req.user ? req.user.id : null;
		const blogs = await Blog.find({ user: userId }).sort({ createdAt: -1 });

		res.status(200).json({
			success: true,
			data: blogs,
		});
	} catch (error) {
		res.status(500).json({
			success: false,
			message: "Error fetching blogs",
			error: error.message,
		});
	}
};

// Updating a blog post
const updateBlogController = async (req, res) => {
	try {
		const { id } = req.params;
		const { title, content, tags, status } = req.body;

		const updatedBlog = await Blog.findByIdAndUpdate(id, { title, content, tags, status }, { new: true });

		res.status(200).json({
			success: true,
			data: updatedBlog,
		});
	} catch (error) {
		res.status(500).json({
			success: false,
			message: "Error updating blog post",
			error: error.message,
		});
	}
};

// Deleting a blog post
const deleteBlogController = async (req, res) => {
	try {
		const { id } = req.params;
		await Blog.findByIdAndDelete(id);

		res.status(200).json({
			success: true,
			message: "Blog post deleted successfully",
		});
	} catch (error) {
		res.status(500).json({
			success: false,
			message: "Error deleting blog post",
			error: error.message,
		});
	}
};

module.exports = {
	createJournal,
	getUserJournals,
	updateJournalController,
	deleteJournalController,
	createBlogController,
	getUserBlogsController,
	updateBlogController,
	deleteBlogController,
};
