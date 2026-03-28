import React, { useEffect, useState } from "react";
import { api } from "../api.js";

const emptyTask = { title: "", description: "" };

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState(emptyTask);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const loadTasks = async () => {
    setError("");
    try {
      const response = await api.get("/tasks/");
      setTasks(response.data);
    } catch (err) {
      const detail = err.response?.data?.detail || err.message;
      setError(typeof detail === "string" ? detail : "Failed to load tasks.");
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleCreate = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");
    setLoading(true);

    try {
      await api.post("/tasks/", form);
      setForm(emptyTask);
      setMessage("Task created.");
      await loadTasks();
    } catch (err) {
      const detail = err.response?.data?.detail || err.response?.data || err.message;
      setError(typeof detail === "string" ? detail : "Failed to create task.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (taskId) => {
    setMessage("");
    setError("");
    try {
      await api.delete(`/tasks/${taskId}/`);
      setMessage("Task deleted.");
      await loadTasks();
    } catch (err) {
      const detail = err.response?.data?.detail || err.message;
      setError(typeof detail === "string" ? detail : "Failed to delete task.");
    }
  };

  const handleToggle = async (task) => {
    setMessage("");
    setError("");
    try {
      await api.patch(`/tasks/${task.id}/`, { completed: !task.completed });
      setMessage("Task updated.");
      await loadTasks();
    } catch (err) {
      const detail = err.response?.data?.detail || err.message;
      setError(typeof detail === "string" ? detail : "Failed to update task.");
    }
  };

  const handleEdit = async (task, updates) => {
    setMessage("");
    setError("");
    try {
      await api.patch(`/tasks/${task.id}/`, updates);
      setMessage("Task updated.");
      await loadTasks();
    } catch (err) {
      const detail = err.response?.data?.detail || err.message;
      setError(typeof detail === "string" ? detail : "Failed to update task.");
    }
  };

  return (
    <div className="grid">
      <section className="card">
        <h2>Create Task</h2>
        <form onSubmit={handleCreate} className="form">
          <label className="label">
            Title
            <input
              className="input"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
            />
          </label>
          <label className="label">
            Description
            <textarea
              className="input"
              rows="3"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </label>
          <button className="button" type="submit" disabled={loading}>
            {loading ? "Saving..." : "Add Task"}
          </button>
        </form>
        {message ? <p className="success">{message}</p> : null}
        {error ? <p className="error">{error}</p> : null}
      </section>

      <section className="card">
        <h2>Your Tasks</h2>
        {tasks.length === 0 ? (
          <p>No tasks yet.</p>
        ) : (
          <ul className="list">
            {tasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onDelete={handleDelete}
                onToggle={handleToggle}
                onEdit={handleEdit}
              />
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

function TaskItem({ task, onDelete, onToggle, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description || "");

  const handleSave = () => {
    onEdit(task, { title, description });
    setIsEditing(false);
  };

  return (
    <li className="list-item">
      {isEditing ? (
        <div className="task-edit">
          <input className="input" value={title} onChange={(e) => setTitle(e.target.value)} />
          <textarea
            className="input"
            rows="2"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <div className="actions">
            <button className="button" type="button" onClick={handleSave}>
              Save
            </button>
            <button className="button ghost" type="button" onClick={() => setIsEditing(false)}>
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="task-view">
          <div>
            <h3>{task.title}</h3>
            <p>{task.description || "No description"}</p>
            <p className="meta">Status: {task.completed ? "Completed" : "Pending"}</p>
          </div>
          <div className="actions">
            <button className="button" type="button" onClick={() => onToggle(task)}>
              Toggle
            </button>
            <button className="button" type="button" onClick={() => setIsEditing(true)}>
              Edit
            </button>
            <button className="button danger" type="button" onClick={() => onDelete(task.id)}>
              Delete
            </button>
          </div>
        </div>
      )}
    </li>
  );
}
