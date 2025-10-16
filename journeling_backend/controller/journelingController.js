const Journal = require("../model/journelingModel");
const User = require("../model/userModel");
const nodemailer = require("nodemailer");

// Reusable mail sender
async function sendMail(to, subject, htmlContent) {
	try {
		let transporter = nodemailer.createTransporter({
			service: "gmail",
			auth: {
				user: process.env.GMAIL_USER,
				pass: process.env.GMAIL_PASS,
			},
		});

		await transporter.sendMail({
			from: `"Journal App" <${process.env.GMAIL_USER}>`,
			to: to,
			subject: subject,
			html: htmlContent,
		});

		console.log("Email sent successfully to:", to);
	} catch (error) {
		console.error("Email sending failed:", error);
		// Don't throw error here to prevent journal creation failure
	}
}

// Create a new journal + Gmail notification
async function createJournalController(req, res) {
	try {
		const professionalId = req.user.id;
		const { title, thoughts, mood, content } = req.body;

		// Validate required fields
		if (!title || !thoughts || !content) {
			return res.status(400).json({
				message: "Title, thoughts, and content are required",
			});
		}

		const journal = new Journal({
			title,
			professionalId,
			thoughts,
			mood: mood || "neutral", // Default mood
			content,
		});

		await journal.save();

		// Find the logged-in user's email
		const user = await User.findById(professionalId);

		// Send email notification (non-blocking)
		if (user && user.email) {
			const emailContent = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">Hi ${user.name || "User"},</h2>
          <p>Your <strong>${thoughts}</strong> journal entry has been saved successfully! ✨</p>
          <div style="background: #f5f5f5; padding: 15px; border-radius: 5px; margin: 20px 0;">
            <p><strong>Title:</strong> ${title}</p>
            <p><strong>Content:</strong> ${content.substring(0, 200)}${content.length > 200 ? "..." : ""}</p>
          </div>
          <p>Keep journaling and stay positive! 🌟</p>
          <p>Best regards,<br>Your Journal App Team</p>
        </div>
      `;

			// Send to both user and admin
			const recipients = [user.email];
			if (process.env.ADMIN_EMAIL && process.env.ADMIN_EMAIL !== user.email) {
				recipients.push(process.env.ADMIN_EMAIL);
			}

			sendMail(recipients, "New Journal Entry Saved", emailContent);
		}

		res.status(201).json({
			message: "Journal created successfully",
			journal: {
				id: journal._id,
				title: journal.title,
				thoughts: journal.thoughts,
				mood: journal.mood,
				createdAt: journal.createdAt,
			},
		});
	} catch (err) {
		console.error("Journal creation error:", err);
		res.status(500).json({
			message: "Failed to create journal",
			error: process.env.NODE_ENV === "development" ? err.message : undefined,
		});
	}
}

// Update a journal (only by owner)
async function updateJournalController(req, res) {
	try {
		const { id } = req.params;
		const professionalId = req.user.id;
		const updates = req.body;

		updates.updatedAt = new Date();

		const journal = await Journal.findOneAndUpdate({ _id: id, professionalId, isDeleted: false }, updates, { new: true });

		if (!journal) {
			return res.status(404).json({
				message: "Journal not found or not authorized to update",
			});
		}

		res.status(200).json({
			message: "Journal updated successfully",
			journal,
		});
	} catch (err) {
		console.error("Journal update error:", err);
		res.status(500).json({ message: "Failed to update journal" });
	}
}

// View all journals of logged-in professional
async function viewMyJournalsController(req, res) {
	try {
		const professionalId = req.user.id;
		const { page = 1, limit = 10, thoughts } = req.query;

		const filter = { professionalId, isDeleted: false };
		if (thoughts) {
			filter.thoughts = thoughts;
		}

		// Filtering by date range
		if (startDate || endDate) {
			filter.createdAt = {};
			if (startDate) {
				filter.createdAt.$gte = new Date(startDate);
			}
			if (endDate) {
				filter.createdAt.$lte = new Date(endDate);
				end.setHours(23, 59, 59, 999);
				filter.createdAt.$lte = end;
			}
		}

		const journals = await Journal.find(filter)
			.sort({ createdAt: -1 })
			.limit(limit * 1)
			.skip((page - 1) * limit);

		const total = await Journal.countDocuments(filter);

		res.status(200).json({
			message: "Journals fetched successfully",
			journals,
			pagination: {
				currentPage: page,
				totalPages: Math.ceil(total / limit),
				totalEntries: total,
			},
		});
	} catch (err) {
		console.error("Fetch journals error:", err);
		res.status(500).json({ message: "Failed to fetch journals" });
	}
}

// View a single journal
async function viewJournalController(req, res) {
	try {
		const { id } = req.params;
		const professionalId = req.user.id;

		const journal = await Journal.findOne({
			_id: id,
			professionalId, // Only owner can view their journals
			isDeleted: false,
		});

		if (!journal) {
			return res.status(404).json({ message: "Journal not found" });
		}

		res.status(200).json({
			message: "Journal fetched successfully",
			journal,
		});
	} catch (err) {
		console.error("View journal error:", err);
		res.status(500).json({ message: "Failed to fetch journal" });
	}
}

// Soft delete a journal (only by owner)
async function deleteJournalController(req, res) {
	try {
		const { id } = req.params;
		const professionalId = req.user.id;

		const journal = await Journal.findOneAndUpdate(
			{ _id: id, professionalId, isDeleted: false },
			{ isDeleted: true, deletedAt: new Date() },
			{ new: true }
		);

		if (!journal) {
			return res.status(404).json({
				message: "Journal not found or not authorized to delete",
			});
		}

		res.status(200).json({
			message: "Journal deleted successfully",
		});
	} catch (err) {
		console.error("Delete journal error:", err);
		res.status(500).json({ message: "Failed to delete journal" });
	}
}

module.exports = {
	createJournalController,
	updateJournalController,
	viewMyJournalsController,
	viewJournalController,
	deleteJournalController,
};
