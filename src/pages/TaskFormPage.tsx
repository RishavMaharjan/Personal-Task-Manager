import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { createTask, getTaskById, updateTask } from "../services/taskService";
import type { NewTask, TaskPriority, TaskStatus } from "../types/task";
import Loader from "../components/Loader";
import FieldError from "../components/FieldError";
import ErrorMessage from "../components/ErrorMessage";
import FormField from "../components/FormField";

function TaskFormPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = id !== undefined;

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<TaskStatus>("todo");
  const [priority, setPriority] = useState<TaskPriority | "">("");
  const [dueDate, setDueDate] = useState("");
  const [originalDate, setOriginalDate] = useState("");
  const [loading, setLoading] = useState(isEdit);
  const [loadError, setLoadError] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [saving, setSaving] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [touched, setTouched] = useState({
    title: false,
    description: false,
    priority: false,
    dueDate: false,
  });

  // Edit mode: fill the form with the existing task
  useEffect(() => {
    if (!isEdit) return;
    getTaskById(Number(id))
      .then((task) => {
        setTitle(task.title);
        setDescription(task.description);
        setStatus(task.status);
        setPriority(task.priority);
        setDueDate(task.dueDate);
        setOriginalDate(task.dueDate);
      })
      .catch((err: Error) => setLoadError(err.message))
      .finally(() => setLoading(false));
  }, [id, isEdit, attempt]);

  const retry = () => {
    setLoading(true);
    setLoadError("");
    setAttempt((n) => n + 1);
  };

  const today = new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD

  const titleError = !title.trim()
    ? "Title is required"
    : title.trim().length < 3
      ? "Title must be at least 3 characters"
      : "";
  const descriptionError = !description.trim() ? "Description is required" : "";
  const priorityError = !priority ? "Select a priority" : "";
  // An old task can keep its original date when edited
  const dueDateError = !dueDate
    ? "Due date is required"
    : dueDate < today && dueDate !== originalDate
      ? "Due date cannot be in the past"
      : "";

  const isValid =
    !titleError && !descriptionError && !priorityError && !dueDateError;

  const handleSubmit = async (e: { preventDefault: () => void }) => {
    e.preventDefault();
    if (!isValid || !priority) return;

    const data: NewTask = {
      title: title.trim(),
      description: description.trim(),
      status,
      priority,
      dueDate,
    };

    setSaving(true);
    setSubmitError("");
    try {
      if (isEdit) {
        await updateTask(Number(id), data);
      } else {
        await createTask(data);
      }
      navigate("/tasks");
    } catch {
      setSubmitError("Could not save the task. Please try again.");
      setSaving(false);
    }
  };

  if (loading) return <Loader />;
  if (loadError) return <ErrorMessage message={loadError} onRetry={retry} />;

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h1>{isEdit ? "Edit task" : "New task"}</h1>

      <FormField
        id="title"
        label="Title"
        value={title}
        error={touched.title ? titleError : ""}
        onChange={setTitle}
        onBlur={() => setTouched((t) => ({ ...t, title: true }))}
      />
      {touched.title && titleError && <FieldError message={titleError} />}

      <label htmlFor="description">Description</label>
      <textarea
        id="description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        onBlur={() => setTouched((t) => ({ ...t, description: true }))}
      />
      {touched.description && descriptionError && (
        <FieldError message={descriptionError} />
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
      {touched.priority && priorityError && (
        <FieldError message={priorityError} />
      )}

      <FormField
        id="dueDate"
        label="Due date"
        type="date"
        min={isEdit ? undefined : today}
        value={dueDate}
        error={touched.dueDate ? dueDateError : ""}
        onChange={setDueDate}
        onBlur={() => setTouched((t) => ({ ...t, dueDate: true }))}
      />
      {touched.dueDate && dueDateError && <FieldError message={dueDateError} />}

      {submitError && <p role="alert">{submitError}</p>}

      <button type="submit" disabled={!isValid || saving}>
        {saving ? "Saving..." : isEdit ? "Save changes" : "Add task"}
      </button>
    </form>
  );
}

export default TaskFormPage;
