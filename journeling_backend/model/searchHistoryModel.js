const { mongoose } = require("mongoose");

const searchHistorySchema = new mongoose.Schema({
	userId: {
		type: mongoose.Schema.Types.ObjectId,
		ref: "User", // assuming you have a User model
		required: true,
	},
	searchQuery: {
		type: String,
		required: true,
	},
	searchedAt: {
		type: Date,
		default: Date.now,
	},
});

module.exports = mongoose.model("SearchHistory", searchHistorySchema);
