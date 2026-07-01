const express = require('express');
const router = express.Router();
const Task = require('../models/Task');

// @desc    Get all tasks with optional search, filtering, and sorting
// @route   GET /api/tasks
router.get('/', async (req, res) => {
  try {
    const { status, priority, category, search, sortBy, sortOrder } = req.query;
    
    // Build query object
    const query = {};
    
    if (status) {
      query.status = status;
    }
    if (priority) {
      query.priority = priority;
    }
    if (category) {
      query.category = category;
    }
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    // Build sort object
    let sort = {};
    if (sortBy) {
      const order = sortOrder === 'desc' ? -1 : 1;
      sort[sortBy] = order;
    } else {
      // Default sort by createdAt descending (newest first)
      sort.createdAt = -1;
    }

    const tasks = await Task.find(query).sort(sort);
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: 'Server error retrieving tasks', error: error.message });
  }
});

// @desc    Get a single task by ID
// @route   GET /api/tasks/:id
router.get('/:id', async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }
    res.json(task);
  } catch (error) {
    if (error.kind === 'ObjectId') {
      return res.status(440).json({ message: 'Invalid Task ID' });
    }
    res.status(500).json({ message: 'Server error retrieving task', error: error.message });
  }
});

// @desc    Create a new task
// @route   POST /api/tasks
router.post('/', async (req, res) => {
  try {
    const { title, description, status, priority, category, dueDate } = req.body;
    
    // Simple verification
    if (!title || title.trim().length < 3) {
      return res.status(400).json({ message: 'Task title must be at least 3 characters long' });
    }

    const newTask = new Task({
      title,
      description,
      status,
      priority,
      category,
      dueDate: dueDate || null
    });

    const savedTask = await newTask.save();
    res.status(201).json(savedTask);
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(val => val.message);
      return res.status(400).json({ message: 'Validation Error', errors: messages });
    }
    res.status(500).json({ message: 'Server error creating task', error: error.message });
  }
});

// @desc    Update a task
// @route   PUT /api/tasks/:id
router.put('/:id', async (req, res) => {
  try {
    const { title, description, status, priority, category, dueDate } = req.body;
    
    // Validate if title is provided and valid
    if (title !== undefined && title.trim().length < 3) {
      return res.status(400).json({ message: 'Task title must be at least 3 characters long' });
    }

    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      { title, description, status, priority, category, dueDate },
      { new: true, runValidators: true }
    );

    if (!updatedTask) {
      return res.status(404).json({ message: 'Task not found' });
    }

    res.json(updatedTask);
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(val => val.message);
      return res.status(400).json({ message: 'Validation Error', errors: messages });
    }
    if (error.kind === 'ObjectId') {
      return res.status(400).json({ message: 'Invalid Task ID' });
    }
    res.status(500).json({ message: 'Server error updating task', error: error.message });
  }
});

// @desc    Delete a task
// @route   DELETE /api/tasks/:id
router.delete('/:id', async (req, res) => {
  try {
    const deletedTask = await Task.findByIdAndDelete(req.params.id);
    if (!deletedTask) {
      return res.status(404).json({ message: 'Task not found' });
    }
    res.json({ message: 'Task deleted successfully', id: req.params.id });
  } catch (error) {
    if (error.kind === 'ObjectId') {
      return res.status(400).json({ message: 'Invalid Task ID' });
    }
    res.status(500).json({ message: 'Server error deleting task', error: error.message });
  }
});

module.exports = router;
