const express = require("express");
const { getAllJournals, deleteJournalAdmin, flagJournal } = require("../controller/journalManagementController");
const { validateTokenMiddleware } = require("../middleware/AuthMiddleware");


const router = express.Router();

// Public route: fetch all journals
router.get("/", getAllJournals);

// Protected routes (admin features)
router.get("/", validateTokenMiddleware, getAllJournals);
router.delete("/:id", validateTokenMiddleware, deleteJournalAdmin);
router.put("/flag/:id", validateTokenMiddleware, flagJournal);

module.exports = router;
