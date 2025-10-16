const express = require("express");
const { addComment, getComments, deleteComment } = require("../controller/commentsController");
const { validateTokenMiddleware } = require("../middleware/AuthMiddleware");

const router = express.Router();

// Public route: get comments
// Fetch comments for a journal or blog via query params (?journalId=... or ?blogId=...)
router.get("/", getComments);

// Protected routes: add and delete comments
router.post("/", validateTokenMiddleware, addComment);
router.delete("/:id", validateTokenMiddleware, deleteComment);

module.exports = router;
