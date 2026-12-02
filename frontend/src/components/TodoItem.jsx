import { useState } from "react";

function TodoItem({
    todo,
    index,
    total,
    onToggle,
    onUpdate,
    onDelete,
    onMove
}) {
    const [isEditing, setIsEditing] = useState(false);
    const [editTitle, setEditTitle] = useState(todo.title);

    const handleSave = async () => {
        if (!editTitle.trim()) return;
        const ok = await onUpdate(todo._id, editTitle.trim());
        if (ok) setIsEditing(false);
    };

    return (
        <li className={`todo-item ${todo.isCompleted ? "completed" : ""}`}>
            <input
                type="checkbox"
                checked={todo.isCompleted}
                onChange={() => onToggle(todo._id, !todo.isCompleted)}
            />

            {isEditing ? (
                <input
                    className="edit-input"
                    type="text"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSave()}
                    autoFocus
                />
            ) : (
                <span className="todo-title">{todo.title}</span>
            )}

            <div className="todo-actions">
                <button
                    type="button"
                    onClick={() => onMove(todo._id, index)}
                    disabled={index === 0}
                    title="Move up"
                >
                    ↑
                </button>
                <button
                    type="button"
                    onClick={() => onMove(todo._id, index + 2)}
                    disabled={index === total - 1}
                    title="Move down"
                >
                    ↓
                </button>
                {isEditing ? (
                    <>
                        <button type="button" onClick={handleSave}>Save</button>
                        <button
                            type="button"
                            onClick={() => {
                                setEditTitle(todo.title);
                                setIsEditing(false);
                            }}
                        >
                            Cancel
                        </button>
                    </>
                ) : (
                    <button type="button" onClick={() => setIsEditing(true)}>Edit</button>
                )}
                <button type="button" className="delete-btn" onClick={() => onDelete(todo._id)}>
                    Delete
                </button>
            </div>
        </li>
    );
}

export default TodoItem;
