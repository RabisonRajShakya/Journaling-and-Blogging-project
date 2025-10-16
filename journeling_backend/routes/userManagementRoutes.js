const express = require("express");

const { validateTokenMiddleware } = require("../middleware/AuthMiddleware");
const { getAllUsers, getUserById, updateUser, deleteUser } = require("../controller/userManagementController");

const router = express.Router();

// Public route: fetch all users
router.get("/", getAllUsers);

// Protected routes (if you add future admin features)
router.get("/:id", validateTokenMiddleware, getUserById);
router.put("/:id", validateTokenMiddleware, updateUser);
router.delete("/:id", validateTokenMiddleware, deleteUser);

// // Add new user
// router.post("/", validateTokenMiddleware, addUser);

module.exports = router;
