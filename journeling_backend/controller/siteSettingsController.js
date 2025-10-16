// const mongoose = require("mongoose");
const siteSettings = require("../model/siteSettingsModel");

// Get user's site settings
const getSiteSettings = async (req, res) => {
	try {
		const userId = req.params.userId;

		if (!mongoose.Types.ObjectId.isValid(userId)) {
			return res.status(400).json({ success: false, message: "Invalid user ID" });
		}

		let settings = await SiteSettings.findOne({ userId });

		if (!settings) {
			settings = await SiteSettings.create({ userId });
		}

		res.status(200).json({ success: true, data: settings });
	} catch (error) {
		res.status(500).json({ success: false, message: "Failed to fetch site settings" });
	}
};

// Update user's site settings
const updateSiteSettings = async (req, res) => {
	try {
		const userId = req.params.userId;

		if (!mongoose.Types.ObjectId.isValid(userId)) {
			return res.status(400).json({ success: false, message: "Invalid user ID" });
		}

		const updateData = req.body;

		const updatedSettings = await SiteSettings.findOneAndUpdate(
			{ userId },
			{ $set: updateData },
			{ new: true, upsert: true }
		);

		res.status(200).json({ success: true, data: updatedSettings });
	} catch (error) {
		res.status(500).json({ success: false, message: "Failed to update site settings" });
	}
};

module.exports = {
	getSiteSettings,
	updateSiteSettings,
};
