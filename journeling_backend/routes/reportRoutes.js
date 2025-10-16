const express = require("express");
const { validateTokenMiddleware } = require("../middleware/AuthMiddleware");
const { getReport } = require("../controller/reportController");


const router = express.Router();

// Protected route: fetch user report
router.get("/", validateTokenMiddleware, getReport);

module.exports = router;
