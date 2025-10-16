const { mongoose } = require("mongoose");

const siteSettingsSchema = new mongoose.Schema(
	{
		userId: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "User",
			required: true,
			unique: true,
		},
		notifications: {
			emailNotifications: { type: Boolean, default: false },
			pushNotifications: { type: Boolean, default: false },
			weeklyDigest: { type: Boolean, default: false },
			commentNotifications: { type: Boolean, default: false },
			likeNotifications: { type: Boolean, default: false },
		},
		security: {
			currentPassword: { type: String, default: "" },
			twoFactorEnabled: { type: Boolean, default: false },
		},
		preferences: {
			theme: { type: String, default: "light" },
			language: { type: String, default: "en" },
			timezone: { type: String, default: "" },
			dateFormat: { type: String, default: "MM/DD/YYYY" },
		},
		privacy: {
			profileVisibility: { type: String, default: "public" },
			showEmail: { type: Boolean, default: false },
			allowComments: { type: Boolean, default: true },
			showActivity: { type: Boolean, default: true },
		},
	},
	{ timestamps: true }
);

module.exports = mongoose.model("SiteSettings", siteSettingsSchema);
