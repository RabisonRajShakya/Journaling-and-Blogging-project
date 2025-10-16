const express = require("express");
const { validateTokenMiddleware } = require("../middleware/AuthMiddleware");
const { getUserSettings, updateEmail, changePassword, toggleTwoFactorAuth, deleteAccount, saveAllChanges } = require("../controller/userSettingController");

const router = express.Router();

// Protected route: fetch user settings
router.get("/:userId", validateTokenMiddleware, getUserSettings);

// Protected route: update email
router.put("/update-email", validateTokenMiddleware, updateEmail);

// Protected route: change password
router.put("/change-password", validateTokenMiddleware, changePassword);

// Protected route: toggle two-factor authentication
router.put("/toggle-2fa", validateTokenMiddleware, toggleTwoFactorAuth);

// Protected route: delete account
router.delete("/delete-account", validateTokenMiddleware, deleteAccount);

// Protected route: save all changes
router.put("/save-all", validateTokenMiddleware, saveAllChanges);

module.exports = router;
