const User = require("../model/userModel");
const Blog = require("../model/blogModel");
const Journal = require("../model/journelingModel");

// Get full report of users with their blogs and journals
async function getReport(req, res) {
    try {
        // Fetch all users
        const users = await User.find().select("name email createdAt");

        // Fetch all blogs and journals
        const blogs = await Blog.find().select("title author createdAt").populate("author", "name");
        const journals = await Journal.find().select("title professionalId createdAt").populate("professionalId", "name");

        // Aggregate blogs and journals per user
        const report = users.map((user) => {
            const userBlogs = blogs.filter(
                (blog) => blog.author && blog.author._id.toString() === user._id.toString()
            );
            const userJournals = journals.filter(
                (journal) => journal.professionalId && journal.professionalId._id.toString() === user._id.toString()
            );

            return {
                userId: user._id,
                name: user.name,
                email: user.email,
                joinDate: user.createdAt,
                totalBlogs: userBlogs.length,
                totalJournals: userJournals.length,
                blogs: userBlogs,
                journals: userJournals,
            };
        });

        res.status(200).json({ report });
    } catch (err) {
        console.error("Report fetch error:", err);
        res.status(500).json({ message: "Failed to fetch report" });
    }
};

module.exports = { getReport };
