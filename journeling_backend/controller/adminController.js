const Journal = require("../model/journelingModel");
const User = require("../model/userModel");

// Create Admin Controller for Journaling Website
async function getReportedJournalsController(req, res) {
	try {
		// Fetch journals flagged as reported
		const reportedJournals = await Journal.find({ isReported: true }).populate("userId", "name email");

		res.status(200).json({
			message: "Reported Journals Fetched Successfully",
			data: reportedJournals,
		});
	} catch (err) {
		res.status(500).json({
			message: "Server Error",
			error: err.message,
		});
	}
}

async function getSystemStatsController(req, res) {
	try {
		const totalUsers = await User.countDocuments();
		const totalJournals = await Journal.countDocuments();
		const positiveJournals = await Journal.countDocuments({ thoughts: "positive" });
		const negativeJournals = await Journal.countDocuments({ thoughts: "negative" });
		const neutralJournals = await Journal.countDocuments({ thoughts: "neutral" });
		const reportedJournals = await Journal.countDocuments({ isReported: true });

		res.status(200).json({
			message: "System Stats Fetched Successfully",
			data: {
				totalUsers,
				totalJournals,
				positiveJournals,
				negativeJournals,
				neutralJournals,
				reportedJournals,
			},
		});
	} catch (err) {
		res.status(500).json({
			message: "Server Error",
			error: err.message,
		});
	}
}

async function deleteJournalController(req, res) {
	try {
		const { id } = req.params;

		const journal = await Journal.findByIdAndDelete(id);
		if (!journal) {
			return res.status(404).json({ message: "Journal Not Found" });
		}

		res.status(200).json({
			message: "Journal Deleted Successfully",
		});
	} catch (err) {
		res.status(500).json({
			message: "Server Error",
			error: err.message,
		});
	}
}

module.exports = {
	getReportedJournalsController,
	getSystemStatsController,
	deleteJournalController,
};
