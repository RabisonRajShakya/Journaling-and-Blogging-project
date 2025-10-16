const { mongoose } = require("mongoose");
const entrySchema = new mongoose.Schema(
	{
		userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
		title: { type: String, required: true },
		content: { type: String, required: true },
		excerpt: { type: String },
		type: { type: String, enum: ["journal", "blog"], default: "journal" },
		mood: { type: String },
		privacy: { type: String, enum: ["private", "public"], default: "private" },
		likes: { type: Number, default: 0 },
		comments: { type: Number, default: 0 },
		views: { type: Number, default: 0 },
	},
	{ timestamps: true }
);

module.exports = mongoose.model("Entry", entrySchema);
