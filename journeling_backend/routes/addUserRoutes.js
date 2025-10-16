const express = require("express");
const { validateTokenMiddleware } = require("../middleware/AuthMiddleware");
const { addUser } = require("../controller/userManagementController");


const router = express.Router();

// Add new user
router.post("/", validateTokenMiddleware, addUser);

module.exports = router;
