const Blog = require("../model/blogModel")

// Get all blogs (for admin)
const getAllBlogs = async (req, res) => {
    try {
        const blogs = await Blog.find().sort({ createdAt: -1 });
        res.status(200).json({ success: true, data: blogs });
    } catch (error) {
        res.status(500).json({ success: false, message: "Server error" });
    }
};

// Get single blog by ID
const getBlogById = async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id);
        if (!blog) return res.status(404).json({ success: false, message: "Blog not found" });
        res.status(200).json({ success: true, data: blog });
    } catch (error) {
        res.status(500).json({ success: false, message: "Server error" });
    }
};

// Create new blog
const createBlog = async (req, res) => {
    try {
        const { title, content, author, category } = req.body;

        if (!title || !content || !author) {
            return res.status(400).json({ success: false, message: "Title, content, and author are required" });
        }

        const newBlog = new Blog({ title, content, author, category });
        await newBlog.save();
        res.status(201).json({ success: true, data: newBlog });
    } catch (error) {
        res.status(500).json({ success: false, message: "Server error" });
    }
};

// Update blog by ID
const updateBlog = async (req, res) => {
    try {
        const { title, content, author, category } = req.body;

        const updatedBlog = await Blog.findByIdAndUpdate(
            req.params.id,
            { title, content, author, category },
            { new: true, runValidators: true }
        );

        if (!updatedBlog) return res.status(404).json({ success: false, message: "Blog not found" });

        res.status(200).json({ success: true, data: updatedBlog });
    } catch (error) {
        res.status(500).json({ success: false, message: "Server error" });
    }
};

// Delete blog by ID
const deleteBlog = async (req, res) => {
    try {
        const deletedBlog = await Blog.findByIdAndDelete(req.params.id);
        if (!deletedBlog) return res.status(404).json({ success: false, message: "Blog not found" });

        res.status(200).json({ success: true, message: "Blog deleted successfully" });
    } catch (error) {
        res.status(500).json({ success: false, message: "Server error" });
    }
};

module.exports = {
    getAllBlogs,
    getBlogById,
    createBlog,
    updateBlog,
    deleteBlog,
};
