const Profile = require("../model/profileModel");
const User = require("../model/userModel");

// getting current user's profile
async function getRecentUserProfileController(req, res) {
	try {
		const { id: userId } = req.user;

		const profile = await Profile.findOne({ user: userId }).populate("user", "password");

		if (!profile) { 
			profile = new Profile({ user: userId });
			await profile.save();
			await profile.populate("user", "password");
		}
		res.status(200).json({
			message: "Profile is saved successfully",
			profile,
		});
	} catch (err) {
		console.error(err);
		res.status(500).json({ message: "Profile is not saved ", error: err.message });
	}
}
// updating user profile controller.
async function updateRecentUserProfileController(req, res) { 
	try { 
		const { id: userId } = req.user;
		const updatedProfileData = req.body;

		// removing user from field and updating new profile
		delete updatedProfileData.user;
		const profile = await Profile.findOneAndUpdate({ user: userId }, updatedProfileData, {
			new: true, // returning document
			upsert: true, // Create if doesnot exist
			runValidators: true,
		}).populate("user", "password");

		res.status(200).json({
			message: "Profile is updated successfully",
			profile,
		});
	} catch (err) {
		console.error(err);
		res.status(500).json({ message: "Profile is not updated ", error: err.message });
	}
}

// Viewing user profile
async function getUserProfileController(req, res) {
	try {
		const { userid } = req.params;

		const profile = await Profile.findOne({ user: userid }).populate("user", "-password");

		if (!profile) {
			return res.status(404).json({ message: "Profile not found" });
		}

		res.status(200).json({
			message: "Profile is updated successfully",
			profile,
		});
	} catch (err) {
		console.error(err);
		res.status(500).json({ message: "Profile is not saved ", error: err.message });
	}
}

module.exports = {
	getRecentUserProfileController,
	updateRecentUserProfileController,
	getUserProfileController,
};