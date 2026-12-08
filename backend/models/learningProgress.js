
const mongoose = require("mongoose");

const learningProgressSchema = new mongoose.Schema({

    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Student",
        required: true
    },

    completedTopics: {
        type: [String],
        default: []
    }

});

module.exports = mongoose.model(
    "LearningProgress",
    learningProgressSchema
);
