const express = require("express");
const router = express.Router();
const Project = require("../models/Project");

// GET all projects
router.get("/", async (req, res) => {
  try {
    const projects = await Project.find();
    res.json(projects);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

// ADD project
router.post("/add", async (req, res) => {
  try {
    const newProject = new Project(req.body);
    await newProject.save();

    res.status(201).json({
      message: "Project Added Successfully",
      data: newProject
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

module.exports = router;