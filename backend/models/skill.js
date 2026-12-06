
const mongoose = require("mongoose");

const skillSchema = new mongoose.Schema({

    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Student",
        required: true
    },

    skill: {
        type: String,
        required: true
    },

    level: {
        type: String,
        required: true
    }

});

const Skill = mongoose.model("Skill", skillSchema);

module.exports = Skill;
