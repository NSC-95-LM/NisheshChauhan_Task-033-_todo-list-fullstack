const todoService = require("../services/todo.service");

const getAllTodos = async (req, res, next) => {
    try {
        const todos = await todoService.getAllTodos(req.query);
        res.status(200).json({ success: true, data: todos });
    } catch (err) {
        next(err);
    }
};

const getTodoById = async (req, res, next) => {
    try {
        const todo = await todoService.getTodoById(req.params.id);
        res.status(200).json({ success: true, data: todo });
    } catch (err) {
        next(err);
    }
};

const createTodo = async (req, res, next) => {
    try {
        const todo = await todoService.createTodo(req.body.title);
        res.status(201).json({ success: true, message: "Task created", data: todo });
    } catch (err) {
        next(err);
    }
};

const updateTodo = async (req, res, next) => {
    try {
        const todo = await todoService.updateTodo(req.params.id, req.body.title);
        res.status(200).json({ success: true, message: "Task updated", data: todo });
    } catch (err) {
        next(err);
    }
};

const toggleTodoStatus = async (req, res, next) => {
    try {
        const todo = await todoService.toggleTodoStatus(req.params.id, req.body.isCompleted);
        res.status(200).json({ success: true, message: "Status updated", data: todo });
    } catch (err) {
        next(err);
    }
};

const reorderTodos = async (req, res, next) => {
    try {
        const { taskId, targetPosition } = req.body;
        const todos = await todoService.reorderTodos(taskId, targetPosition);
        res.status(200).json({ success: true, message: "Tasks reordered", data: todos });
    } catch (err) {
        next(err);
    }
};

const deleteTodo = async (req, res, next) => {
    try {
        await todoService.deleteTodo(req.params.id);
        res.status(200).json({ success: true, message: "Task deleted" });
    } catch (err) {
        next(err);
    }
};

const clearCompletedTodos = async (req, res, next) => {
    try {
        const deletedCount = await todoService.clearCompletedTodos();
        res.status(200).json({ success: true, message: `Cleared ${deletedCount} completed task(s)` });
    } catch (err) {
        next(err);
    }
};

module.exports = {
    getAllTodos,
    getTodoById,
    createTodo,
    updateTodo,
    toggleTodoStatus,
    reorderTodos,
    deleteTodo,
    clearCompletedTodos
};
