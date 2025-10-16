var express = require("express");
const { validateTokenMiddleware } = require("../middleware/AuthMiddleware");
const { adminOnlyMiddleware } = require("../middleware/RoleMiddleware");
const {
	getReportedJournalsController,
	getSystemStatsController,
	deleteJournalController,
} = require("../controller/adminController");


var router = express.Router();

// Get all reported journals (admin only)
router.get("/journals/reported", validateTokenMiddleware, adminOnlyMiddleware, getReportedJournalsController);

// Get system statistics (admin only)
router.get("/system/stats", validateTokenMiddleware, adminOnlyMiddleware, getSystemStatsController);

// Delete a journal by ID (admin only)
router.delete("/journal/delete/:id", validateTokenMiddleware, adminOnlyMiddleware, deleteJournalController);

module.exports = router;
