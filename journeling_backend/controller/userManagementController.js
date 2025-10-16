const User = require("../model/userModel");
const UserHistory = require("../model/userHistoryModel");

// Add new user (with history)
const addUser = async (req, res) => {
	const { name, email, role, status, password } = req.body; // include password from frontend
	const performedBy = req.user?.id; // optional: from auth middleware

	if (!name || !email)
		return res.status(400).json({ message: "Name and Email required" });

	try {
		// ✅ allow password to be entered manually (leave blank if not provided)
		const newUser = await User.create({
			name,
			email,
			password: String, // left blank if user hasn’t entered it yet
			role: ["admin", "professional"].includes(role?.toLowerCase())
				? role.toLowerCase()
				: "professional",
			status: status || "active",
		});

		// Save history
		await UserHistory.create({
			action: "Add User",
			userId: newUser._id,
			performedBy,
			details: { name, email, role: newUser.role, status: newUser.status },
		});

		res.status(201).json(newUser);
	} catch (err) {
		console.error(err);
		res.status(500).json({ message: "Failed to add user", error: err.message });
	}
};
// Getting all users (with optional search/filter)
const getAllUsers = async (req, res) => {
	try {
		const { search } = req.query;
		let query = {};

		if (search) {
			query = {
				$or: [
					{ name: { $regex: search, $options: "i" } },
					{ email: { $regex: search, $options: "i" } },
					{ username: { $regex: search, $options: "i" } },
				],
			};
		}

		const users = await User.find(query).sort({ createdAt: -1 });
		res.status(200).json(users);
	} catch (error) {
		console.error("Error fetching users:", error);
		res.status(500).json({ message: "Failed to fetch users" });
	}
};

// Getting a single user by ID
const getUserById = async (req, res) => {
	try {
		const user = await User.findById(req.params.id);
		if (!user) return res.status(404).json({ message: "User not found" });
		res.status(200).json(user);
	} catch (error) {
		console.error("Error fetching user:", error);
		res.status(500).json({ message: "Failed to fetch user" });
	}
};

// Updating a user by ID
const updateUser = async (req, res) => {
	try {
		const { id } = req.params;
		const updatedUser = await User.findByIdAndUpdate(id, req.body, {
			new: true,
			runValidators: true,
		});
		if (!updatedUser) return res.status(404).json({ message: "User not found" });
		res.status(200).json({
			message: "User updated successfully",
			user: updatedUser,
		});
	} catch (error) {
		console.error("Error updating user:", error);
		res.status(500).json({ message: "Failed to update user" });
	}
};

// Deleting a user by ID
const deleteUser = async (req, res) => {
	try {
		const { id } = req.params;
		const deletedUser = await User.findByIdAndDelete(id);
		if (!deletedUser) return res.status(404).json({ message: "User not found" });
		res.status(200).json({ message: "User deleted successfully" });
	} catch (error) {
		console.error("Error deleting user:", error);
		res.status(500).json({ message: "Failed to delete user" });
	}
};

// Export all functions
module.exports = {
	getAllUsers,
	getUserById,
	updateUser,
	deleteUser,
	addUser,
};
