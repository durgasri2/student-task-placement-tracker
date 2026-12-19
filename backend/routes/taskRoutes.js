
const express = require("express");
const mongoose = require("mongoose");
const Task = require("../models/Task");

const router = express.Router();

// GET all tasks
router.get("/", async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      tasks
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch tasks"
    });
  }
});

// POST a new task
router.post("/", async (req, res) => {
  try {
    const { title, category } = req.body;

    if (!title || typeof title !== "string" || !title.trim()) {
      return res.status(400).json({
        success: false,
        message: "Task title is required"
      });
    }

    if (title.trim().length > 100) {
      return res.status(400).json({
        success: false,
        message: "Task title cannot exceed 100 characters"
      });
    }

    const validCategories = [
      "Placement",
      "Learning",
      "Assessment",
      "Personal"
    ];

    if (!validCategories.includes(category)) {
      return res.status(400).json({
        success: false,
        message: "Please select a valid category"
      });
    }

    const task = await Task.create({
      title: title.trim(),
      category
    });

    res.status(201).json({
      success: true,
      message: "Task added successfully",
      task
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to add task"
    });
  }
});

// UPDATE task status
router.patch("/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid task ID"
      });
    }

    const validStatuses = [
      "Pending",
      "In Progress",
      "Completed"
    ];

    if (!validStatuses.includes(req.body.status)) {
      return res.status(400).json({
        success: false,
        message: "Please select a valid status"
      });
    }

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true, runValidators: true }
    );

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found"
      });
    }

    res.status(200).json({
      success: true,
      task
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to update task"
    });
  }
});

// DELETE a task
router.delete("/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid task ID"
      });
    }

    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Task deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to delete task"
    });
  }
});

module.exports = router;
