const User = require("../model/userModel");
const bycrypt = require("bcrypt");

// Getting User Settings
const getUserSettings = async (req, res) => {
    try {
        const userId = req.user.id;
        const user = await User.findById(userId).select("-password");

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json({
            success: true,
            settings: {
                email: user.email,
                twoFactorEnabled: user.twoFactorEnabled,
                theme: user.theme || "light",
                notifications: user.notifications || {},
                privacy: user.privacy || {},
            },
        });
    } catch (error) {
        console.error("Error fetching user settings:", error);
        res.status(500).json({ message: "Server error" });
    }
};
// Updating email address

const updateEmail = async (req, res) => {
    try {
        const userId = req.user.id;
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({ message: "Email is required" });
        }

        const existingEmail = await User.findOne({ email });
        if (existingEmail && existingEmail._id.toString() !== userId) {
            return res.status(400).json({ message: "Email already in use" });
        }

        const user = await User.findByIdAndUpdate(userId, { email }, { new: true });

        res.status(200).json({
            success: true,
            message: "Email updated successfully",
            email: user.email,
        });
    } catch (error) {
        console.error("Error updating email:", error);
        res.status(500).json({ message: "Server error" });
    }
};

// Changing password
const changePassword = async (req, res) => {
    try {
        const userId = req.user.id;
        const { currentPassword, newPassword } = req.body;
        if (!currentPassword || !newPassword) {
            return res.status(400).json({ message: "Current and new passwords are required" });
        }
        const user = await User.findById(userId);
        const isMatch = await bycrypt.compare(currentPassword, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Current password is incorrect" });
        }
        const salt = await bycrypt.genSalt(10);
        user.password = await bycrypt.hash(newPassword, salt);
        await user.save();

        res.status(200).json({ message: "Password changed successfully" });
    } catch (error) {
        console.error("Error changing password:", error);
        res.status(500).json({ message: "Server error" });
    }
};

// Enabaling/Disabling Two-Factor Authentication
const toggleTwoFactorAuth = async (req, res) => {
    try {
        const userId = req.user.id;
        const { enable } = req.body;

        const user = await User.findByIdAndUpdate(userId, { twoFactorEnabled: enable }, { new: true });

        res.status(200).json({
            success: true,
            message: enable
                ? "Two-Factor Authentication enabled"
                : "Two-Factor Authentication disabled",
            twoFactorEnabled: user.twoFactorEnabled,
        });
    } catch (error) {
        console.error("Error toggling Two-Factor Authentication:", error);
        res.status(500).json({ message: "Server error" });
    }
};
// Deleting account which is in danger zone
const deleteAccount = async (req, res) => {
    try {
        const userId = req.user.id;
        await User.findByIdAndDelete(userId);
        res.status(200).json({
            success: true,
            message:
                "Account deleted permanently. All journals, blogs, and data removed.",
        });
    } catch (error) {
        console.error("Error deleting account:", error);
        res.status(500).json({ message: "Server error" });
    }
};
// Saving all changes
const saveAllChanges = async (req, res) => {
    try {
        const userId = req.user.id;
        const { email, notificaition, privacy, theme } = req.body;
        const userData = await User.findByIdAndUpdate(
            userId,
            { email, notificaition, privacy, theme },
            { new: true }
        ).select("-password");

        res.status(200).json({
            success: true,
            message: "Settings updated successfully",
            user,
        });
    } catch (error) {
        console.error("Error saving settings:", error);
        res.status(500).json({ message: "Server error" });
    }
};


module.exports = { getUserSettings, updateEmail, changePassword, toggleTwoFactorAuth, deleteAccount, saveAllChanges };

