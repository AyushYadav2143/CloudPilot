
import express from "express";
import Task from "../models/Task.js";

const router = express.Router();

// GET: Fetch all tasks
router.get("/", async (req, res) => {
    try {
        const tasks = await Task.find().sort({ createdAt: -1 });
        res.status(200).json(tasks);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET: Fetch task by ID
router.get("/:id", async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({ error: "Task not found" });
        }

        res.status(200).json(task);
    } catch (error) {
        res.status(400).json({ error: "Invalid task ID" });
    }
});

// POST: Create task
router.post("/", async (req, res) => {
    try {
        const { title, description } = req.body;

        if (!title || typeof title !== "string" || !title.trim()) {
            return res.status(400).json({
                error: "Valid task title is required"
            });
        }

        const task = await Task.create({
            title,
            description
        });

        res.status(201).json(task);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// PATCH: Update task
router.patch("/:id", async (req, res) => {
    try {
        const task = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({ error: "Task not found" });
        }

        res.status(200).json(task);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// DELETE: Delete task
router.delete("/:id", async (req, res) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
            return res.status(404).json({ error: "Task not found" });
        }

        res.status(200).json({
            message: "Task deleted successfully"
        });
    } catch (error) {
        res.status(400).json({ error: "Invalid task ID" });
    }
});

export default router;
