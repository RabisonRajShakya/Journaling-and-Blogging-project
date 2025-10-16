const Comment = require('../model/commentsModel');

// Add a comment to a blog or journal
async function addComment(req, res) {
    try {
        const { journalId, blogId, content } = req.body;
        const userId = req.user.id; // Assuming auth middleware sets req.user

        // Validate input
        if (!content || (!journalId && !blogId)) {
            return res.status(400).json({ message: "Content and either journalId or blogId are required" });
        }

        // Create comment object
        const comment = new Comment({
            journalId: journalId || null,
            blogId: blogId || null,
            userId,
            content,
            isDeleted: false, // ensure default value
        });

        await comment.save();

        res.status(201).json({ message: "Comment added successfully", comment });
    } catch (err) {
        console.error("Add comment error:", err);
        res.status(500).json({ message: "Failed to add comment" });
    }
}

// Get comments for a blog or journal
async function getComments(req, res) {
    try {
        const { journalId, blogId } = req.query; // use query params

        if (!journalId && !blogId) {
            return res.status(400).json({ message: "journalId or blogId is required" });
        }

        const filter = {
            isDeleted: false,
            ...(journalId && { journalId }),
            ...(blogId && { blogId }),
        };

        const comments = await Comment.find(filter)
            .populate("userId", "name email") // populate user info
            .sort({ createdAt: -1 });

        res.status(200).json({ comments });
    } catch (err) {
        console.error("Get comments error:", err);
        res.status(500).json({ message: "Failed to fetch comments" });
    }
}

// Soft delete a comment
async function deleteComment(req, res) {
    try {
        const { id } = req.params; // comment ID

        const comment = await Comment.findOneAndUpdate(
            { _id: id, isDeleted: false },
            { isDeleted: true, deletedAt: new Date() },
            { new: true }
        );

        if (!comment) {
            return res.status(404).json({ message: "Comment not found" });
        }

        res.status(200).json({ message: "Comment deleted successfully" });
    } catch (err) {
        console.error("Delete comment error:", err);
        res.status(500).json({ message: "Failed to delete comment" });
    }
}

module.exports = { addComment, getComments, deleteComment };
