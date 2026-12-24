import { Link } from 'react-router-dom';
import { useTasks } from '../hooks/useTasks';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';

function TaskListPage() {
  const { tasks, loading, error, reload } = useTasks();

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} onRetry={reload} />;
  if (tasks.length === 0) return <EmptyState message="No tasks yet" />;

  return (
    <section>
      <h1>Tasks</h1>
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <Link to={`/tasks/${task.id}`}>{task.title}</Link>
            <p>
              Status: {task.status} | Priority: {task.priority} | Due:{' '}
              {task.dueDate}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default TaskListPage;