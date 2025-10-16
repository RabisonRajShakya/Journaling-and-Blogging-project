const Journal = require("../model/journelingModel");
const User = require("../model/userModel");

// Get all journals (Admin)
async function getAllJournals(req, res) {
	try {
		// Optional: add pagination
		const { page = 1, limit = 20 } = req.query;
		const skip = (page - 1) * limit;

		const journals = await Journal.find({ isDeleted: false })
			.populate("professionalId", "name email")
			.sort({ createdAt: -1 })
			.skip(parseInt(skip))
			.limit(parseInt(limit));

		const total = await Journal.countDocuments({ isDeleted: false });

		res.status(200).json({
			message: "All journals fetched successfully",
			journals,
			pagination: {
				currentPage: page,
				totalPages: Math.ceil(total / limit),
				totalEntries: total,
			},
		});
	} catch (err) {
		console.error("Fetch all journals error:", err);
		res.status(500).json({ message: "Failed to fetch journals" });
	}
}

// Soft delete any journal (Admin)
async function deleteJournalAdmin(req, res) {
	try {
		const { id } = req.params;

		const journal = await Journal.findOneAndUpdate({ _id: id, isDeleted: false }, { isDeleted: true, deletedAt: new Date() }, { new: true });

		if (!journal) {
			return res.status(404).json({ message: "Journal not found or already deleted" });
		}

		res.status(200).json({ message: "Journal deleted successfully by admin" });
	} catch (err) {
		console.error("Admin delete journal error:", err);
		res.status(500).json({ message: "Failed to delete journal" });
	}
}

// Optionally flag a journal (Admin)
async function flagJournal(req, res) {
	try {
		const { id } = req.params;
		const { flagReason } = req.body;

		if (!flagReason) {
			return res.status(400).json({ message: "Flag reason is required" });
		}

		const journal = await Journal.findByIdAndUpdate(id, { flagged: true, flagReason, flaggedAt: new Date() }, { new: true });

		if (!journal) {
			return res.status(404).json({ message: "Journal not found" });
		}

		res.status(200).json({ message: "Journal flagged successfully", journal });
	} catch (err) {
		console.error("Flag journal error:", err);
		res.status(500).json({ message: "Failed to flag journal" });
	}
}

module.exports = {
	getAllJournals,
	deleteJournalAdmin,
	flagJournal,
};
