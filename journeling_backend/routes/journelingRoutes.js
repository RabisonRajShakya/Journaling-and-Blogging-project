var express = require("express");
const { validateTokenMiddleware } = require("../middleware/AuthMiddleware");
const { createJournalController, updateJournalController, viewMyJournalsController, viewJournalController, deleteJournalController } = require("../controller/journelingController");

var router = express.Router();

// Create a new journal
router.post("/create", validateTokenMiddleware, createJournalController);

// Update a journal by ID
router.put("/journal/update/:id", validateTokenMiddleware, updateJournalController);

// View all journals of the logged-in professional
router.get("/journal/my", validateTokenMiddleware, viewMyJournalsController);

// View a single journal by ID
router.get("/journal/:id", validateTokenMiddleware, viewJournalController);

// Soft delete a journal by ID
router.delete("/journal/delete/:id", validateTokenMiddleware, deleteJournalController);

module.exports = router;
