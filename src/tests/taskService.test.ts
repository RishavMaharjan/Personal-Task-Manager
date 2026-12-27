import { describe, expect, it, vi } from 'vitest';
import { createTask, getTasks } from '../services/taskService';

describe('taskService', () => {
  it('loads tasks and adds a new one', async () => {
    // Fake fetch, so the test doesn't need a server
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => [
          {
            id: 1,
            title: 'First task',
            description: 'Test',
            status: 'todo',
            priority: 'low',
            dueDate: '2027-01-05',
          },
        ],
      }),
    );

    await createTask({
      title: 'Second task',
      description: 'Test',
      status: 'todo',
      priority: 'high',
      dueDate: '2027-01-06',
    });

    const tasks = await getTasks();

    expect(tasks).toHaveLength(2);
    expect(tasks[1].id).toBe(2);
    expect(tasks[1].title).toBe('Second task');
  });
});