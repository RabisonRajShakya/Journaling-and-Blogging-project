const { mongoose } = require("mongoose");

// Feedback Schema
const feedbackSchema = new mongoose.Schema(
	{
		userId: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "User",
			required: true,
		},
		userName: {
			type: String,
			required: true,
		},
		userEmail: {
			type: String,
			required: true,
		},
		comments: {
			type: String,
			required: true,
		},
		rating: {
			type: Number,
			required: true,
			min: 1,
			max: 5,
		},
		status: {
			type: String,
			enum: ["Pending", "Reviewed", "Resolved"],
			default: "Pending",
		},
		isDeleted: {
			type: Boolean,
			default: false,
		},
	},
	{ timestamps: true }
);

module.exports = mongoose.model("Feedback", feedbackSchema);
