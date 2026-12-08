const express = require("express");
const router = express.Router();

const CareerRoadmap = require("../models/careerRoadmap");
const Student = require("../models/student");

// SAVE CAREER ROADMAP
router.post("/save", async (req, res) => {
    try {
        const { studentId, career, completedSteps } = req.body;

        const student = await Student.findById(studentId);

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        const roadmap = await CareerRoadmap.findOneAndUpdate(
            { student: studentId },
            { career, completedSteps },
            { new: true, upsert: true, runValidators: true }
        );

        res.status(200).json({
            success: true,
            message: "Career roadmap saved successfully",
            roadmap
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// GET CAREER ROADMAP
router.get("/:studentId", async (req, res) => {
    try {
        const roadmap = await CareerRoadmap.findOne({
            student: req.params.studentId
        });

        res.status(200).json({
            success: true,
            roadmap
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

module.exports = router;