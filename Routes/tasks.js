import express from "express";
import { readTasks, writeTasks } from "../Utils/fileHandler.js";

const router = express.Router();

// GET all tasks
router.get("/", (req, res) => {
  const { status } = req.query;
  const tasks = readTasks();

  if (status) {
    const filtered = tasks.filter((task) => task.status === status);
    return res.json({ success: true, data: filtered });
  }

  res.json({ success: true, data: tasks });
});

// GET task by ID
router.get("/:id", (req, res) => {
  const id = Number(req.params.id);
  if (isNaN(id)) {
    return res.status(400).json({ success: false, message: "Invalid task ID" });
  }

  const tasks = readTasks();
  const task = tasks.find((t) => t.id === id);

  if (!task) {
    return res
      .status(404)
      .json({ success: false, message: "Task not found..." });
  }

  res.json({ success: true, data: task });
});

// Create new task
router.post("/", (req, res) => {
  const { title, status } = req.body;

  if (!title) {
    return res
      .status(400)
      .json({ success: false, message: "Title is required" });
  }

  const tasks = readTasks();
  const newTask = { id: Date.now(), title, status: status || "pending" };
  tasks.push(newTask);
  writeTasks(tasks);

  res.status(201).json({ success: true, data: newTask });
});

// Update task
router.put("/:id", (req, res) => {
  const id = Number(req.params.id);
  if (isNaN(id)) {
    return res.status(400).json({ success: false, message: "Invalid task ID" });
  }

  const { title, status } = req.body;
  const tasks = readTasks();
  const taskIndex = tasks.findIndex((t) => t.id === id);

  if (taskIndex === -1) {
    return res.status(404).json({ success: false, message: "Task not found" });
  }

  tasks[taskIndex] = {
    ...tasks[taskIndex],
    title: title || tasks[taskIndex].title,
    status: status || tasks[taskIndex].status,
  };

  writeTasks(tasks);
  res.json({ success: true, data: tasks[taskIndex] });
});

// Delete task
router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);
  if (isNaN(id)) {
    return res.status(400).json({ success: false, message: "Invalid task ID" });
  }

  let tasks = readTasks();
  const initialLength = tasks.length;
  tasks = tasks.filter((t) => t.id !== id);

  if (tasks.length === initialLength) {
    return res.status(404).json({ success: false, message: "Task not found" });
  }

  writeTasks(tasks);
  res.json({ success: true, message: "Task deleted successfully" });
});

export default router;
