import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createTask } from "../services/taskService";
import type { TaskPriority, TaskStatus } from "../types/task";

function TaskFormPage() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<TaskStatus>("todo");
  const [priority, setPriority] = useState<TaskPriority | "">("");
  const [dueDate, setDueDate] = useState("");
  const [saving, setSaving] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [touched, setTouched] = useState({
    title: false,
    description: false,
    priority: false,
    dueDate: false,
  });

  const today = new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD

  const titleError = !title.trim()
    ? "Title is required"
    : title.trim().length < 3
      ? "Title must be at least 3 characters"
      : "";
  const descriptionError = !description.trim() ? "Description is required" : "";
  const priorityError = !priority ? "Select a priority" : "";
  const dueDateError = !dueDate
    ? "Due date is required"
    : dueDate < today
      ? "Due date cannot be in the past"
      : "";

  const isValid =
    !titleError && !descriptionError && !priorityError && !dueDateError;

  const handleSubmit = async (e: { preventDefault: () => void }) => {
    e.preventDefault();
    if (!isValid || !priority) return;

    setSaving(true);
    setSubmitError("");
    try {
      await createTask({
        title: title.trim(),
        description: description.trim(),
        status,
        priority,
        dueDate,
      });
      navigate("/tasks");
    } catch {
      setSubmitError("Could not save the task. Please try again.");
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h1>New task</h1>

      <label htmlFor="title">Title</label>
      <input
        id="title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onBlur={() => setTouched((t) => ({ ...t, title: true }))}
      />
      {touched.title && titleError && <p role="alert">{titleError}</p>}

      <label htmlFor="description">Description</label>
      <textarea
        id="description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        onBlur={() => setTouched((t) => ({ ...t, description: true }))}
      />
      {touched.description && descriptionError && (
        <p role="alert">{descriptionError}</p>
      )}

      <label htmlFor="status">Status</label>
      <select
        id="status"
        value={status}
        onChange={(e) => setStatus(e.target.value as TaskStatus)}
      >
        <option value="todo">To do</option>
        <option value="in progress">In progress</option>
        <option value="done">Done</option>
      </select>

      <label htmlFor="priority">Priority</label>
      <select
        id="priority"
        value={priority}
        onChange={(e) => setPriority(e.target.value as TaskPriority | "")}
        onBlur={() => setTouched((t) => ({ ...t, priority: true }))}
      >
        <option value="">Select...</option>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
      {touched.priority && priorityError && <p role="alert">{priorityError}</p>}

      <label htmlFor="dueDate">Due date</label>
      <input
        id="dueDate"
        type="date"
        min={today}
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
        onBlur={() => setTouched((t) => ({ ...t, dueDate: true }))}
      />
      {touched.dueDate && dueDateError && <p role="alert">{dueDateError}</p>}

      {submitError && <p role="alert">{submitError}</p>}

      <button type="submit" disabled={!isValid || saving}>
        {saving ? "Saving..." : "Add task"}
      </button>
    </form>
  );
}

export default TaskFormPage;
