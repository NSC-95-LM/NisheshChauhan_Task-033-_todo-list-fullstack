import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "http://localhost:8081"
});

export const getTodos = async (params = {}) => {
    const { data } = await api.get("/todos", { params });
    return data.data;
};

export const createTodo = async (title) => {
    const { data } = await api.post("/todos", { title });
    return data.data;
};

export const updateTodo = async (id, title) => {
    const { data } = await api.put(`/todos/${id}`, { title });
    return data.data;
};

export const toggleTodoStatus = async (id, isCompleted) => {
    const { data } = await api.patch(`/todos/${id}/status`, { isCompleted });
    return data.data;
};

export const reorderTodos = async (taskId, targetPosition) => {
    const { data } = await api.patch("/todos/reorder", { taskId, targetPosition });
    return data.data;
};

export const deleteTodo = async (id) => {
    await api.delete(`/todos/${id}`);
};

export const clearCompletedTodos = async () => {
    await api.delete("/todos/completed");
};
