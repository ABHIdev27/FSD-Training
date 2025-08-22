const express = require('express');
const Task = require("../modals/userModel");
const { userDefault, userHome } = require('../controllers/userController');

const router = express.Router();

// User routes
router.get('/', userDefault);
router.get('/home', userHome);

// Simple Task routes
router.post("/tasks", async (req, res) => {
  const task = new Task(req.body);
  await task.save();
  res.json(task);
});

router.get("/tasks", async (req, res) => {
  const tasks = await Task.find();
  res.json(tasks);
});

module.exports = router;