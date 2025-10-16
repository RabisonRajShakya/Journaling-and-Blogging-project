const express = require("express");
const { validateTokenMiddleware } = require("../middleware/AuthMiddleware");
const { getAdminHomePageData } = require("../controller/dashboardController");



const router = express.Router();

// Public route: fetch dashboard data
router.get("/", getAdminHomePageData);

// Protected routes (if you add future admin features)
router.get("/", validateTokenMiddleware, getAdminHomePageData);

module.exports = router;
