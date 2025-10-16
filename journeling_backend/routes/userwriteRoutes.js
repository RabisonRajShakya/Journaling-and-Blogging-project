const express = require("express");
const router = express.Router();

// Optional: middleware to verify user authentication
const { createJournal, getUserJournals, updateJournalController, deleteJournalController, createBlogController, getUserBlogsController, updateBlogController, deleteBlogController } = require("../controller/userwriteController");
const { validateTokenMiddleware } = require("../middleware/AuthMiddleware");


// ------------------- JOURNAL ROUTES -------------------

// Create a new journal (draft or published)
router.post("/journal/create", validateTokenMiddleware, createJournal);

// Get all journals of logged-in user
router.get("/journal/all", validateTokenMiddleware, getUserJournals);

// Update an existing journal
router.put("/journal/update/:id", validateTokenMiddleware, updateJournalController);

// Delete a journal
router.delete("/journal/delete/:id", validateTokenMiddleware, deleteJournalController);


// ------------------- BLOG ROUTES -------------------

// Create a new blog post
router.post("/blog/create", validateTokenMiddleware, createBlogController);

// Get all blogs of logged-in user
router.get("/blog/all", validateTokenMiddleware, getUserBlogsController);

// Update an existing blog post
router.put("/blog/update/:id", validateTokenMiddleware, updateBlogController);

// Delete a blog post
router.delete("/blog/delete/:id", validateTokenMiddleware, deleteBlogController);


// ------------------- EXPORT -------------------
module.exports = router;
