var express = require("express");
const { validateTokenMiddleware } = require("../middleware/AuthMiddleware");
const { exportUsersCSV } = require("../controller/exportController");



var router = express.Router();

// Export users as CSV (admin only)
router.get("/export", validateTokenMiddleware, exportUsersCSV);

module.exports = router;
