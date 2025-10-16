const express = require("express");
const { validateTokenMiddleware } = require("../middleware/AuthMiddleware");
const { getAllJournals, getJournalById, createJournal, updateJournal, deleteJournal, toggleFavoriteJournal } = require("../controller/myJournalController");


const router = express.Router();

// 🟢 Public routes
router.get("/", getAllJournals);
router.get("/:id", getJournalById);

// 🔒 Protected routes (require login)
router.post("/", validateTokenMiddleware, createJournal);
router.put("/:id", validateTokenMiddleware, updateJournal);
router.delete("/:id", validateTokenMiddleware, deleteJournal);
// ✅ Toggle favorite route added
router.put("/:id/favorite", validateTokenMiddleware, toggleFavoriteJournal);
module.exports = router;
