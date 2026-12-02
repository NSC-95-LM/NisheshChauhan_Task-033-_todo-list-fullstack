import { useEffect, useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoItem from "./components/TodoItem";
import {
    getTodos,
    createTodo,
    updateTodo,
    toggleTodoStatus,
    reorderTodos,
    deleteTodo,
    clearCompletedTodos
} from "./services/todoApi";

function App() {
    const [todos, setTodos] = useState([]);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("all");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const fetchTodos = async () => {
        setLoading(true);
        setError("");
        try {
            const params = {};
            if (search.trim()) params.search = search.trim();
            if (filter !== "all") params.status = filter;
            const data = await getTodos(params);
            setTodos(data);
        } catch (err) {
            setError(err.response?.data?.message || "Failed to load tasks");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTodos();
    }, [search, filter]);

    const handleAdd = async (title) => {
        setError("");
        try {
            const newTodo = await createTodo(title);
            setTodos((prev) => [...prev, newTodo]);
            return true;
        } catch (err) {
            setError(err.response?.data?.message || "Failed to add task");
            return false;
        }
    };

    const handleToggle = async (id, isCompleted) => {
        setError("");
        try {
            const updated = await toggleTodoStatus(id, isCompleted);
            setTodos((prev) => prev.map((t) => (t._id === id ? updated : t)));
        } catch (err) {
            setError(err.response?.data?.message || "Failed to update status");
        }
    };

    const handleUpdate = async (id, title) => {
        setError("");
        try {
            const updated = await updateTodo(id, title);
            setTodos((prev) => prev.map((t) => (t._id === id ? updated : t)));
            return true;
        } catch (err) {
            setError(err.response?.data?.message || "Failed to update task");
            return false;
        }
    };

    const handleDelete = async (id) => {
        setError("");
        try {
            await deleteTodo(id);
            setTodos((prev) => prev.filter((t) => t._id !== id));
        } catch (err) {
            setError(err.response?.data?.message || "Failed to delete task");
        }
    };

    const handleMove = async (taskId, targetPosition) => {
        setError("");
        try {
            const reordered = await reorderTodos(taskId, targetPosition);
            setTodos(reordered);
        } catch (err) {
            setError(err.response?.data?.message || "Failed to reorder tasks");
        }
    };

    const handleClearCompleted = async () => {
        setError("");
        try {
            await clearCompletedTodos();
            setTodos((prev) => prev.filter((t) => !t.isCompleted));
        } catch (err) {
            setError(err.response?.data?.message || "Failed to clear completed tasks");
        }
    };

    const completedCount = todos.filter((t) => t.isCompleted).length;

    return (
        <div className="app-container">
            <h1>To-Do List</h1>

            <TodoForm onAdd={handleAdd} disabled={loading} />

            <div className="controls">
                <input
                    type="text"
                    className="search-input"
                    placeholder="Search tasks..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                <div className="filters">
                    {["all", "active", "completed"].map((status) => (
                        <button
                            key={status}
                            type="button"
                            className={filter === status ? "active" : ""}
                            onClick={() => setFilter(status)}
                        >
                            {status[0].toUpperCase() + status.slice(1)}
                        </button>
                    ))}
                </div>
            </div>

            {error && <p className="error-msg">{error}</p>}
            {loading && <p className="status-msg">Loading tasks...</p>}

            {!loading && todos.length === 0 ? (
                <p className="status-msg">No tasks found.</p>
            ) : (
                <ul className="todo-list">
                    {todos.map((todo, index) => (
                        <TodoItem
                            key={todo._id}
                            todo={todo}
                            index={index}
                            total={todos.length}
                            onToggle={handleToggle}
                            onUpdate={handleUpdate}
                            onDelete={handleDelete}
                            onMove={handleMove}
                        />
                    ))}
                </ul>
            )}

            {completedCount > 0 && (
                <div className="footer-actions">
                    <span>{completedCount} completed</span>
                    <button type="button" onClick={handleClearCompleted}>
                        Clear Completed
                    </button>
                </div>
            )}
        </div>
    );
}

export default App;
