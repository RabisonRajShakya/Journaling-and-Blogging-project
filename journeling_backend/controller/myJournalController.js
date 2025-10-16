const Journal = require("../model/journelingModel");

// Creating a new journal entries

const toggleFavoriteJournal = async (req, res) => {
	try {
		const journalId = req.params.id;
		const journal = await Journal.findById(journalId);

		if (!journal) {
			return res.status(404).json({ message: "Journal not found" });
		}

		// Toggle favorite (example)
		journal.isFavorite = !journal.isFavorite;
		await journal.save();

		res.status(200).json({
			message: journal.isFavorite ? "Journal added to favorites" : "Journal removed from favorites",
			journal,
		});
	} catch (error) {
		console.error(error);
		res.status(500).json({ message: "Server error" });
	}
};
const createJournal = async (req, res) => {
	try {
		const { title, content, userId, isPrivate } = req.body;

		if (!title || !content || !userId) {
			return res.status(400).json({ message: "All fields are required" });
		}
		const newJournal = new Journal({
			title,
			content,
			userId,
			isPrivate: isPrivate || false,
			createdAt: new Date(),
			updatedAt: new Date(),
		});
		const savedJournal = await newJournal.save();
		res.status(201).json(savedJournal);
	} catch (error) {
		console.error("Error creating journal:", error);
		res.status(500).json({ message: "Internal server error" });
	}
};

// Getting all journal entries
const getAllJournals = async (req, res) => {
	try {
		const searchQuery = req.query.search || "";
		// Saving search history in database
		if (searchQuery && req.user && req.user._id) {
			await SearchHistory.create({
				userId: req.user._id,
				searchQuery,
			});
		}
		// If searchQuery exists, filter by title or content
		const filter = searchQuery
			? {
					$or: [{ title: { $regex: searchQuery, $options: "i" } }, { content: { $regex: searchQuery, $options: "i" } }],
			  }
			: {};
		const journals = await Journal.find().sort({ createdAt: -1 });
		res.status(200).json(journals);
	} catch (error) {
		console.error("Error fetching journals:", error);
		res.status(500).json({ message: "Server error while fetching journals" });
	}
};

// Getting a journal by ID
const getJournalById = async (req, res) => {
	try {
		const { id } = req.params;
		const journal = await Journal.findById(id);

		if (!journal) return res.status(404).json({ message: "Journal not found" });

		res.status(200).json(journal);
	} catch (error) {
		console.error("Error fetching journal:", error);
		res.status(500).json({ message: "Server error while fetching journal" });
	}
};
// Updating a journal entry
const updateJournal = async (req, res) => {
	try {
		const { id } = req.params;
		const { title, content, isPrivate } = req.body;

		const journal = await Journal.findById(id);
		if (!journal) return res.status(404).json({ message: "Journal not found" });

		journal.title = title || journal.title;
		journal.content = content || journal.content;
		if (isPrivate !== undefined) journal.isPrivate = isPrivate;
		journal.updatedAt = new Date();

		const updatedJournal = await journal.save();
		res.status(200).json(updatedJournal);
	} catch (error) {
		console.error("Error updating journal:", error);
		res.status(500).json({ message: "Server error while updating journal" });
	}
};
// Deleting a journal entry
const deleteJournal = async (req, res) => {
	try {
		const { id } = req.params;
		const journal = await Journal.findByIdAndDelete(id);

		if (!journal) return res.status(404).json({ message: "Journal not found" });

		res.status(200).json({ message: "Journal is deleted successfully" });
	} catch (error) {
		console.error("Error deleting journal:", error);
		res.status(500).json({ message: "Server error while deleting journal" });
	}
};
module.exports = {
	createJournal,
	getAllJournals,
	getJournalById,
	updateJournal,
	deleteJournal,
	toggleFavoriteJournal,
};
