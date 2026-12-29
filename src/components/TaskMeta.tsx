import type { Task } from "../types/task";

interface TaskMetaProps {
  task: Task;
}

export default function TaskMeta({ task }: TaskMetaProps) {
  return (
    <p>
      Status: {task.status} | Priority: {task.priority} | Due: {task.dueDate}
    </p>
  );
}
