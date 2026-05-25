const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const projectRoutes = require("./routes/projectRoutes");
const Project = require("./models/Project");

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/portfolio")
.then(() => {
    console.log("MongoDB Connected Successfully");
})
.catch((err) => {
    console.log("MongoDB Error:", err);
});

// API Routes
app.use("/api/projects", projectRoutes);

// Test Route
app.get("/", (req, res) => {
    res.send("Portfolio Backend Running");
});
app.get("/add-project", async (req, res) => {

  const project = new Project({
    title: "Portfolio Website",
    description: "Personal MERN Portfolio Website",
    techStack: ["React", "Node.js", "MongoDB"],
    githubLink: "https://github.com/sravanimolleti57",
    liveLink: "https://portfolio.com"
  });

  await project.save();

  res.send("Project Added Successfully");
});

// Server
app.listen(5000, () => {
    console.log("Server running on port 5000");
});