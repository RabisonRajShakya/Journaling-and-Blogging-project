var express = require("express");
const { validateTokenMiddleware } = require("../middleware/AuthMiddleware");
const { getSiteSettings, updateSiteSettings } = require("../controller/siteSettingsController");


var router = express.Router();

// Get user's site settings
router.get("/settings/:userId", validateTokenMiddleware, getSiteSettings);

// Update user's site settings
router.put("/settings/update/:userId", validateTokenMiddleware, updateSiteSettings);

module.exports = router;
