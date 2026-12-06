
const express = require("express");
const router = express.Router();

const Skill = require("../models/skill");
const Student = require("../models/student");

// ADD SKILL
router.post("/add", async (req, res) => {
    try {
        const { studentId, skill, level } = req.body;

        const student = await Student.findById(studentId);

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        const newSkill = new Skill({
            student: studentId,
            skill: skill,
            level: level
        });

        await newSkill.save();

        res.status(201).json({
            success: true,
            message: "Skill added successfully",
            skill: newSkill
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            success: false,
            message: "Unable to add skill"
        });
    }
});


// GET MY SKILLS
router.get("/my-skills/:studentId", async (req, res) => {
    try {
        const studentId = req.params.studentId;

        const skills = await Skill.find({
            student: studentId
        });

        res.status(200).json({
            success: true,
            skills: skills
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            success: false,
            message: "Unable to fetch skills"
        });
    }
});

module.exports = router;
