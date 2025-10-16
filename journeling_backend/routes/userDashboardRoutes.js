const express = require("express");
const { validateTokenMiddleware } = require("../middleware/AuthMiddleware");
const { getDashboard, createEntry } = require("../controller/userDashboardController");

const router = express.Router();

// Protected route: fetch dashboard data for a user
router.get("/:userId", validateTokenMiddleware, getDashboard);

// Protected route: create new entry
router.post("/new", validateTokenMiddleware, createEntry);

module.exports = router;
