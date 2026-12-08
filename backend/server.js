
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");

const userRoutes = require("./routes/userRoutes");
const skillRoutes = require("./routes/skillRoutes");
const learningProgressRoutes = require("./routes/learningProgressRoutes");
const careerRoadmapRoutes = require("./routes/careerRoadmapRoutes");

dotenv.config();

const app = express();

app.use(cors({
    origin: "http://localhost:5174",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());

connectDB();

app.use("/api/user", userRoutes);
app.use("/api/skills", skillRoutes);
app.use("/api/learning-progress", learningProgressRoutes);
app.use("/api/career-roadmap", careerRoadmapRoutes);

app.get("/", (req, res) => {
    res.send("SkillBridge Backend Server Running");
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});
