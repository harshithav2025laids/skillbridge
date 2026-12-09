
const mongoose = require("mongoose");

const careerRoadmapSchema = new mongoose.Schema({
    student: {
        type: mongoose.Schema.Types.ObjectId..,
        ref: "Student",
        required: true
    },
    career: {
        type: String,
        required: true
    },
    completedSteps: {
        type: [String],
        default: []
    }
});

module.exports = mongoose.model("CareerRoadmap", careerRoadmapSchema);
