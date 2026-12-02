import { useState } from "react";

function TodoForm({ onAdd, disabled }) {
    const [title, setTitle] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!title.trim()) return;
        const ok = await onAdd(title.trim());
        if (ok) setTitle("");
    };

    return (
        <form className="todo-form" onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Add a new task..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                disabled={disabled}
            />
            <button type="submit" disabled={disabled || !title.trim()}>
                Add
            </button>
        </form>
    );
}

export default TodoForm;
