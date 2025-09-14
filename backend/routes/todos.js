const express = require("express");
const {
  getTodos,
  createTodo,
  updateTodo,
  deleteTodo,
} = require("../controllers/todoController");
const auth = require("../middleware/auth");

const router = express.Router();

// All routes are protected
router.use(auth);

// @route   GET /api/todos
// @desc    Get all todos for user
// @access  Private
router.get("/", getTodos);

// @route   POST /api/todos
// @desc    Create new todo
// @access  Private
router.post("/", createTodo);

// @route   PUT /api/todos/:id
// @desc    Update todo
// @access  Private
router.put("/:id", updateTodo);

// @route   DELETE /api/todos/:id
// @desc    Delete todo
// @access  Private
router.delete("/:id", deleteTodo);

module.exports = router;
