
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

const userRoutes = require("./routes/userRoutes");

app.use("/api/user", userRoutes);

app.get("/", (req, res) => {
    res.send("SkillBridge Backend Server Running");
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});
