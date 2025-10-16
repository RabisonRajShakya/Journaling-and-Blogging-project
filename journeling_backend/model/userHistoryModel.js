const { mongoose } = require("mongoose");

const userHistorySchema = new mongoose.Schema({
  action: { type: String, required: true }, // e.g., "Add User"
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  performedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // admin who performed the action
  timestamp: { type: Date, default: Date.now },
  details: Object, // store extra info like name, email, role, status
});

module.exports = mongoose.model("UserHistory", userHistorySchema);