
const express = require("express");
const router = express.Router();

const Student = require("../models/student");
const bcrypt = require("bcryptjs");

// STUDENT REGISTER
router.post("/register", async (req, res) => {
    try {
        const { name, email, password, age } = req.body;

        const existingUser = await Student.findOne({ email });

        if (existingUser) {
            return res.json({
                success: false,
                message: "Email already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newStudent = new Student({
            name,
            email,
            password: hashedPassword,
            age
        });

        await newStudent.save();

        res.json({
            success: true,
            message: "Registration successful"
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            success: false,
            message: "Registration failed"
        });
    }
});

// STUDENT LOGIN
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        const student = await Student.findOne({ email });

        if (!student) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            student.password
        );

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        res.json({
            success: true,
            message: "Login successful",
            student: {
                id: student._id,
                name: student.name,
                email: student.email
            }
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            success: false,
            message: "Login failed"
        });
    }
});

module.exports = router;
