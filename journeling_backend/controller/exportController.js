const User = require("../model/userModel");
const ExportHistory = require("../model/exportHistoryModel"); // <-- import export history model
const { Parser } = require("json2csv"); // npm install json2csv

// Export users as CSV
const exportUsersCSV = async (req, res) => {
	try {
		// Fetch all users (adjust fields as needed)
		const users = await User.find({}).select("name email role status journalCount postCount joinDate lastActive");

		if (!users.length) {
			return res.status(404).json({ message: "No users to export" });
		}

		// Convert JSON to CSV
		const fields = ["name", "email", "role", "status", "journalCount", "postCount", "joinDate", "lastActive"];
		const parser = new Parser({ fields });
		const csv = parser.parse(users);

		// Save export history
		await ExportHistory.create({
			adminId: req.user.id, // assuming validateTokenMiddleware adds req.user
			exportType: "users",
			recordCount: users.length,
		});

		// Set headers for CSV download
		res.header("Content-Type", "text/csv");
		res.attachment("users_export.csv");
		return res.send(csv);
	} catch (error) {
		console.error(error);
		res.status(500).json({ message: "Failed to export users" });
	}
};

module.exports = { exportUsersCSV };
