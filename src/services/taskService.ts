import type { Task, NewTask } from '../types/task';

const DATA_URL = `${import.meta.env.BASE_URL}data/tasks.json`;
const DELAY_MS = 500;


let tasks: Task[] | null = null;

const delay = (ms: number = DELAY_MS) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms));

async function loadTasks(): Promise<Task[]> {
  if (tasks === null) {
    const response = await fetch(DATA_URL);
    if (!response.ok) {
      throw new Error(`Could not load tasks (status ${response.status})`);
    }
    tasks = (await response.json()) as Task[];
  }
  return tasks;
}

export async function getTasks(): Promise<Task[]> {
  await delay();
  return [...(await loadTasks())];
}

export async function getTaskById(id: number): Promise<Task> {
  await delay();
  const task = (await loadTasks()).find((t) => t.id === id);
  if (!task) throw new Error('Task not found');
  return task;
}

export async function createTask(newTask: NewTask): Promise<Task> {
  await delay();
  const current = await loadTasks();
  const nextId = Math.max(0, ...current.map((t) => t.id)) + 1;
  const task: Task = { id: nextId, ...newTask };
  tasks = [...current, task];
  return task;
}

export async function updateTask(id: number, changes: NewTask): Promise<Task> {
  await delay();
  const current = await loadTasks();
  if (!current.some((t) => t.id === id)) throw new Error('Task not found');
  const updated: Task = { id, ...changes };
  tasks = current.map((t) => (t.id === id ? updated : t));
  return updated;
}

export async function deleteTask(id: number): Promise<void> {
  await delay();
  const current = await loadTasks();
  if (!current.some((t) => t.id === id)) throw new Error('Task not found');
  tasks = current.filter((t) => t.id !== id);
}