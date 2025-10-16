const { mongoose } = require("mongoose");
const exportHistorySchema = new mongoose.Schema({
	adminId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
	exportType: { type: String, enum: ["users", "journals", "blogs"], required: true },
	exportDate: { type: Date, default: Date.now },
	recordCount: { type: Number, required: true },
});

module.exports = mongoose.model("ExportHistory", exportHistorySchema);
