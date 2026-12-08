
const express = require("express");
const router = express.Router();

const LearningProgress = require("../models/learningProgress");
const Student = require("../models/student");

// SAVE LEARNING PROGRESS
router.post("/save", async (req, res) => {
    try {

        const { studentId, completedTopics } = req.body;

        const student = await Student.findById(studentId);

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        const progress = await LearningProgress.findOneAndUpdate(
            { student: studentId },
            { completedTopics: completedTopics },
            { new: true, upsert: true, runValidators: true }
        );

        res.json({
            success: true,
            message: "Progress saved successfully",
            progress: progress
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            success: false,
            message: "Unable to save progress"
        });
    }
});


// GET LEARNING PROGRESS
router.get("/:studentId", async (req, res) => {
    try {

        const progress = await LearningProgress.findOne({
            student: req.params.studentId
        });

        res.json({
            success: true,
            completedTopics: progress
                ? progress.completedTopics
                : []
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            success: false,
            message: "Unable to fetch progress"
        });
    }
});

module.exports = router;
