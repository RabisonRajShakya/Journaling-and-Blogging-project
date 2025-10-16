const Entry = require("../model/entryModel");
const User = require("../model/userModel");

// Get dashboard data for a user
const getDashboard = async (req, res) => {
	try {
		const userId = req.params.userId;

		// Fetch user
		const user = await User.findById(userId);
		if (!user) return res.status(404).json({ message: "User not found" });

		// Dashboard stats
		const totalEntries = await Entry.countDocuments({ userId });
		const publishedBlogs = await Entry.countDocuments({ userId, type: "blog", privacy: "public" });

		// Calculate total words without mongoose aggregation
		const entries = await Entry.find({ userId });
		const totalWords = entries.reduce((sum, entry) => sum + (entry.content ? entry.content.length : 0), 0);

		// Recent entries
		const recentEntries = await Entry.find({ userId }).sort({ createdAt: -1 }).limit(5);

		// Quick actions (static for now)
		const quickActions = [
			{ label: "New Journal", type: "journal" },
			{ label: "Write Blog", type: "blog" },
			{ label: "View Calendar", type: "calendar" },
			{ label: "Analytics", type: "analytics" },
		];

		res.json({
			stats: {
				totalEntries,
				publishedBlogs,
				writingStreak: user.writingStreak,
				totalWords,
			},
			recentEntries,
			quickActions,
			dailyGoal: user.dailyGoal,
		});
	} catch (error) {
		console.error(error);
		res.status(500).json({ message: "Server error" });
	}
};

// Create a new journal or blog entry
const createEntry = async (req, res) => {
	try {
		const { userId, title, content, type, mood, privacy } = req.body;

		if (!userId || !title || !content) {
			return res.status(400).json({ message: "User, title, and content are required" });
		}

		const excerpt = content.length > 100 ? content.substring(0, 100) + "..." : content;

		const newEntry = new Entry({
			userId,
			title,
			content,
			excerpt,
			type: type || "journal",
			mood: mood || "",
			privacy: privacy || "private",
			likes: 0,
			comments: 0,
			views: 0,
		});

		await newEntry.save();

		res.status(201).json({ message: "Entry created successfully", entry: newEntry });
	} catch (error) {
		console.error(error);
		res.status(500).json({ message: "Server error" });
	}
};

// Export the controller
module.exports = {
	getDashboard,
	createEntry,
};
