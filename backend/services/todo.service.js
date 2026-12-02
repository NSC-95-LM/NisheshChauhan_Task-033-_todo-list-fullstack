const Todo = require("../models/todo.model");

const createError = (message, statusCode) => {
    const err = new Error(message);
    err.statusCode = statusCode;
    return err;
};

const getAllTodos = async ({ search, status } = {}) => {
    const query = {};
    if (search) query.title = { $regex: search.trim(), $options: "i" };
    if (status === "completed") query.isCompleted = true;
    if (status === "active") query.isCompleted = false;

    return Todo.find(query).sort({ order: 1, createdAt: 1 });
};

const getTodoById = async (id) => {
    const todo = await Todo.findById(id);
    if (!todo) throw createError(`Task not found for id: ${id}`, 404);
    return todo;
};

const createTodo = async (title) => {
    if (!title || !title.trim()) throw createError("Please provide a task title", 400);

    const lastTodo = await Todo.findOne().sort({ order: -1 });
    const order = lastTodo ? lastTodo.order + 1 : 1;

    return Todo.create({ title: title.trim(), order });
};

const updateTodo = async (id, title) => {
    if (!title || !title.trim()) throw createError("Please provide a valid task title", 400);

    const todo = await Todo.findByIdAndUpdate(
        id,
        { title: title.trim() },
        { new: true, runValidators: true }
    );
    if (!todo) throw createError(`Task not found for id: ${id}`, 404);
    return todo;
};

const toggleTodoStatus = async (id, isCompleted) => {
    const todo = await Todo.findById(id);
    if (!todo) throw createError(`Task not found for id: ${id}`, 404);

    todo.isCompleted = typeof isCompleted === "boolean" ? isCompleted : !todo.isCompleted;
    return todo.save();
};

const reorderTodos = async (taskId, targetPosition) => {
    const todos = await Todo.find().sort({ order: 1, createdAt: 1 });
    const currentIndex = todos.findIndex((t) => t._id.toString() === taskId);

    if (currentIndex === -1) throw createError(`Task not found for id: ${taskId}`, 404);
    if (typeof targetPosition !== "number" || targetPosition < 1 || targetPosition > todos.length) {
        throw createError("Invalid target position", 400);
    }

    const [moved] = todos.splice(currentIndex, 1);
    todos.splice(targetPosition - 1, 0, moved);

    await Promise.all(
        todos.map((todo, idx) => Todo.findByIdAndUpdate(todo._id, { order: idx + 1 }))
    );

    return Todo.find().sort({ order: 1, createdAt: 1 });
};

const deleteTodo = async (id) => {
    const todo = await Todo.findByIdAndDelete(id);
    if (!todo) throw createError(`Task not found for id: ${id}`, 404);
    return todo;
};

const clearCompletedTodos = async () => {
    const result = await Todo.deleteMany({ isCompleted: true });
    return result.deletedCount;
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
