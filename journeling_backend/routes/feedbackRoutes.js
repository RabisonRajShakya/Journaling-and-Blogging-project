var express = require("express");

const { createFeedback, getAllFeedbacks, getFeedbackById, updateFeedback, deleteFeedback } = require("../controller/feedbackController");
const { validateTokenMiddleware } = require("../middleware/AuthMiddleware");


var router = express.Router();

// Create a new feedback
router.post("/create", validateTokenMiddleware, createFeedback);

// Get all feedbacks (with optional search and status filter)
router.get("/all", validateTokenMiddleware, getAllFeedbacks);

// Get a single feedback by ID
router.get("/:id", validateTokenMiddleware, getFeedbackById);

// Update feedback by ID
router.put("/update/:id", validateTokenMiddleware, updateFeedback);

// Soft delete feedback by ID
router.delete("/delete/:id", validateTokenMiddleware, deleteFeedback);

module.exports = router;
