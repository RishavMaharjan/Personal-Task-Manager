import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getTaskById } from '../services/taskService';
import type { Task } from '../types/task';
import { Link } from 'react-router-dom';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
function TaskDetailPage() {
  const { id } = useParams();
  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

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

return (
  <article>
    <h1>{task.title}</h1>
    <p>{task.description}</p>
    <p>Status: {task.status}</p>
    <p>Priority: {task.priority}</p>
    <p>Due: {task.dueDate}</p>
    <Link to="/tasks">Back to tasks</Link>
  </article>
);
}

export default TaskDetailPage;