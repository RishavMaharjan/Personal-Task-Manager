import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { deleteTask, getTaskById } from "../services/taskService";
import type { Task } from "../types/task";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

function TaskDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  useEffect(() => {
    getTaskById(Number(id))
      .then(setTask)
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id, attempt]);

  const retry = () => {
    setLoading(true);
    setError(null);
    setAttempt((n) => n + 1);
  };

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} onRetry={retry} />;
  if (!task) return null;

  const handleDelete = async () => {
    if (!window.confirm(`Delete "${task.title}"?`)) return;

    setDeleting(true);
    setDeleteError("");
    try {
      await deleteTask(task.id);
      navigate("/tasks");
    } catch {
      setDeleteError("Could not delete the task. Please try again.");
      setDeleting(false);
    }
  };

  return (
    <article>
      <h1>{task.title}</h1>
      <p>{task.description}</p>
      <p>Status: {task.status}</p>
      <p>Priority: {task.priority}</p>
      <p>Due: {task.dueDate}</p>
      {deleteError && <p role="alert">{deleteError}</p>}
      <Link to={`/tasks/${task.id}/edit`}>Edit</Link>{" "}
      <button type="button" onClick={handleDelete} disabled={deleting}>
        {deleting ? "Deleting..." : "Delete"}
      </button>{" "}
      <Link to="/tasks">Back to tasks</Link>
    </article>
  );
}

export default TaskDetailPage;
