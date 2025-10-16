const { mongoose } = require("mongoose");


const userSchema = new mongoose.Schema({
	name: {
		type: String,
		required: true,
	},
	email: {
		type: String,
		required: true,
		unique: true,
	},
	password: {
		type: String,
		required: true,
		select: false,
	},
	// googleId: {
	// 	type: String,
	// 	unique: true,
	// },

	role: {
		type: String,
		enum: ["professional", "admin",],
		default: "professional",
	},

// New field to track when the user joined
	// joinDate: { type: Date, default: Date.now },
    // lastActive: { type: Date }, // optional
	// status: { type: String, default: "active" }, // optional: active, inactive, banned
});

const User = mongoose.model("User", userSchema);
module.exports = User;
