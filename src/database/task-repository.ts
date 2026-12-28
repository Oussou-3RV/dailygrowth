import type { SQLiteDatabase } from 'expo-sqlite';

import type { Task, TaskDraft } from '@/models';

type TaskRow = {
  id: string;
  title: string;
  is_done: 0 | 1;
  due_date: string | null;
  goal_id: string | null;
};

export async function findTasks(db: SQLiteDatabase): Promise<Task[]> {
  const rows = await db.getAllAsync<TaskRow>('SELECT * FROM tasks ORDER BY created_at, rowid');
  return rows.map((row) => ({
    id: row.id,
    title: row.title,
    isDone: row.is_done === 1,
    dueDate: row.due_date,
    goalId: row.goal_id,
  }));
}

export async function insertTask(db: SQLiteDatabase, task: Task): Promise<void> {
  await db.runAsync(
    'INSERT INTO tasks (id, title, is_done, due_date, goal_id) VALUES (?, ?, ?, ?, ?)',
    [task.id, task.title, Number(task.isDone), task.dueDate, task.goalId],
  );
}

export async function updateTask(db: SQLiteDatabase, id: string, draft: TaskDraft): Promise<void> {
  await db.runAsync('UPDATE tasks SET title = ?, due_date = ?, goal_id = ? WHERE id = ?', [
    draft.title,
    draft.dueDate,
    draft.goalId,
    id,
  ]);
}

export async function toggleTask(db: SQLiteDatabase, id: string): Promise<void> {
  await db.runAsync('UPDATE tasks SET is_done = 1 - is_done WHERE id = ?', [id]);
}

export async function deleteTask(db: SQLiteDatabase, id: string): Promise<void> {
  await db.runAsync('DELETE FROM tasks WHERE id = ?', [id]);
}
