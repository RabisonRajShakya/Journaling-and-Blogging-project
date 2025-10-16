const { mongoose } = require("mongoose");

const journalSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    professionalId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    thoughts: {
        type: String,
        enum: ['positive', 'negative', 'neutral'],
        required: true,
    },
    mood: {
        type: String,
        enum: ['happy', 'sad', 'angry', 'anxious', 'excited', 'calm'],
        required: true,
    },
    content: {
        type: String,
        required: true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    }, 
    updatedAt: {
        type: Date,
        default: Date.now,
    },
    deletedAt: {
        type: Date,
    },
    isDeleted: {
        type: Boolean,
        default: false,
    },
},
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("Journal", journalSchema);