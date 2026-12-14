export type TaskStatus = 'todo' | 'in progress' | 'done';
export type TaskPriority = 'low' | 'medium' | 'high';
export type NewTask = Omit<Task, 'id'>;


export interface Task {
  id: number;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string;
}