const Feedback = require("../model/feedbackModel")

// Creating new feedback
const createFeedback = async (req, res) => {
	try {
		const { userId, userName, userEmail, comment, rating, status } = req.body;

		if (!userId || !userName || !userEmail || !comment || !rating) {
			return res.status(400).json({ message: "All fields are required!" });
		}

		const newFeedback = await Feedback.create({
			userId,
			userName,
			userEmail,
			comment,
			rating,
			status: status || "Pending",
		});

		res.status(201).json(newFeedback);
	} catch (error) {
		res.status(500).json({ message: "Failed to create feedback", error: error.message });
	}
};

// Getting all feedbacks (with optional search by name/email/comment and filter by status)
const getAllFeedbacks = async (req, res) => {
	try {
		const { search, status } = req.query;
		const query = { isDeleted: false }; // Removed TypeScript ": any"

		if (search) {
			const regex = new RegExp(search, "i"); // case-insensitive search
			query.$or = [{ userName: regex }, { userEmail: regex }, { comment: regex }];
		}

		if (status && status !== "all") {
			query.status = status;
		}

		const feedbacks = await Feedback.find(query).sort({ createdAt: -1 });
		res.status(200).json(feedbacks);
	} catch (error) {
		res.status(500).json({ message: "Failed to fetch feedbacks", error: error.message });
	}
};

// Getting single feedback by ID
const getFeedbackById = async (req, res) => {
	try {
		const feedback = await Feedback.findById(req.params.id);
		if (!feedback || feedback.isDeleted) {
			return res.status(404).json({ message: "Feedback not found" });
		}
		res.status(200).json(feedback);
	} catch (error) {
		res.status(500).json({ message: "Failed to fetch feedback", error: error.message });
	}
};

// Update feedback (e.g., status or comment)
const updateFeedback = async (req, res) => {
	try {
		const { comment, status, rating } = req.body;
		const feedback = await Feedback.findById(req.params.id);

		if (!feedback || feedback.isDeleted) {
			return res.status(404).json({ message: "Feedback not found" });
		}

		if (comment) feedback.comment = comment;
		if (status) feedback.status = status;
		if (rating) feedback.rating = rating;

		await feedback.save();
		res.status(200).json(feedback);
	} catch (error) {
		res.status(500).json({ message: "Failed to update feedback", error: error.message });
	}
};

// Soft delete feedback
const deleteFeedback = async (req, res) => {
	try {
		const feedback = await Feedback.findById(req.params.id);
		if (!feedback || feedback.isDeleted) {
			return res.status(404).json({ message: "Feedback not found" });
		}

		feedback.isDeleted = true;
		await feedback.save();

		res.status(200).json({ message: "Feedback deleted successfully" });
	} catch (error) {
		res.status(500).json({ message: "Failed to delete feedback", error: error.message });
	}
};

module.exports = {
	createFeedback,
	getAllFeedbacks,
	getFeedbackById,
	updateFeedback,
	deleteFeedback,
};
