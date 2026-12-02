const express = require("express");
const todoController = require("../controllers/todo.controller");

const router = express.Router();

router.get("/", todoController.getAllTodos);
router.post("/", todoController.createTodo);
router.patch("/reorder", todoController.reorderTodos);
router.delete("/completed", todoController.clearCompletedTodos);
router.get("/:id", todoController.getTodoById);
router.put("/:id", todoController.updateTodo);
router.patch("/:id/status", todoController.toggleTodoStatus);
router.delete("/:id", todoController.deleteTodo);

module.exports = router;
