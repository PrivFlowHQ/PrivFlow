import Realm from 'realm';
import { Task } from '../models/Task';
import { getDatabase } from '../database';
import logger from '../utils/logger';

/**
 * Input type for creating a task (plain object, not Realm.Object)
 */
type TaskInput = {
  externalId: string;
  source: 'todoist' | 'notion' | 'apple-reminders';
  title: string;
  description?: string;
  dueDate?: Date;
  priority?: number; // Optional - defaults to 4 (low priority) if not provided
  isCompleted: boolean;
  completedAt?: Date;
  tags?: string[];
  projectId?: string;
  projectName?: string;
};

/**
 * Service class for Task CRUD operations
 */
export class TaskService {
  /**
   * Create a new task
   */
  static createTask(taskData: TaskInput): Task {
    if (!taskData || typeof taskData !== 'object') {
      throw new Error('Invalid task data');
    }
    const { externalId, title, isCompleted } = taskData;
    if (!externalId || !title || typeof isCompleted !== 'boolean') {
      throw new Error('Missing required fields for task');
    }
    if (
      taskData.dueDate &&
      (!(taskData.dueDate instanceof Date) || isNaN(taskData.dueDate.getTime()))
    ) {
      throw new Error('dueDate must be a valid Date');
    }
    const db = getDatabase();
    let createdTask: Task | null = null;

    db.write(() => {
      createdTask = db.create<Task>('Task', {
        _id: new Realm.BSON.ObjectId(),
        priority: 4, // Default to low priority if not provided
        ...taskData,
        createdAt: new Date(),
        updatedAt: new Date(),
        syncedAt: new Date(),
      });
    });

    if (!createdTask) {
      throw new Error('Failed to create task');
    }

    return createdTask;
  }

  /**
   * Get all tasks
   */
  static getAllTasks(): Realm.Results<Task> {
    const db = getDatabase();
    const results = db.objects<Task>('Task');
    try {
      logger.debug('TaskService.getAllTasks called', { count: results.length });
    } catch (err) {
      console.error(
        'Logger debug call failed in TaskService.getAllTasks:',
        err,
      );
    }
    return results;
  }

  /**
   * Explicit live results variant (alias of getAllTasks)
   */
  static getAllTasksLive(): Realm.Results<Task> {
    return this.getAllTasks();
  }

  /**
   * Snapshot variant returning a plain array
   */
  static getAllTasksSnapshot(): Task[] {
    const db = getDatabase();
    const results = db.objects<Task>('Task');
    return Array.from(results);
  }

  /**
   * Get a task by ID
   */
  static getTaskById(id: Realm.BSON.ObjectId): Task | null {
    const db = getDatabase();
    return db.objectForPrimaryKey<Task>('Task', id);
  }

  /**
   * Get a task by external ID
   */
  static getTaskByExternalId(externalId: string, source: string): Task | null {
    const db = getDatabase();
    const tasks = db.objects<Task>('Task');
    const filtered = tasks.filtered(
      'externalId == $0 AND source == $1',
      externalId,
      source,
    );

    return filtered.length > 0 ? filtered[0] : null;
  }

  /**
   * Get tasks by source
   */
  static getTasksBySource(
    source: 'todoist' | 'notion' | 'apple-reminders',
  ): Task[] {
    const db = getDatabase();
    const tasks = db.objects<Task>('Task');

    return tasks.filtered('source == $0', source).map(task => task);
  }

  /**
   * Get incomplete tasks
   */
  static getIncompleteTasks(): Task[] {
    const db = getDatabase();
    const tasks = db.objects<Task>('Task');

    return tasks.filtered('isCompleted == false').map(task => task);
  }

  /**
   * Get completed tasks
   */
  static getCompletedTasks(): Task[] {
    const db = getDatabase();
    const tasks = db.objects<Task>('Task');

    return tasks.filtered('isCompleted == true').map(task => task);
  }

  /**
   * Get tasks by priority
   */
  static getTasksByPriority(priority: number): Task[] {
    const db = getDatabase();
    const tasks = db.objects<Task>('Task');

    return tasks.filtered('priority == $0', priority).map(task => task);
  }

  /**
   * Paginated snapshot retrieval for large task lists
   */
  static getTasksPage(params: { offset?: number; limit?: number }): Task[] {
    const { offset = 0, limit = 50 } = params;
    const db = getDatabase();
    const results = db.objects<Task>('Task').sorted('createdAt', true);
    return Array.from(results).slice(offset, offset + limit);
  }

  /**
   * Get overdue tasks (incomplete tasks with due date in the past)
   */
  static getOverdueTasks(): Task[] {
    const db = getDatabase();
    const now = new Date();
    const tasks = db.objects<Task>('Task');

    return tasks
      .filtered('isCompleted == false AND dueDate != nil AND dueDate < $0', now)
      .map(task => task);
  }

  /**
   * Get tasks due today
   */
  static getTasksDueToday(): Task[] {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const db = getDatabase();
    const tasks = db.objects<Task>('Task');

    return tasks
      .filtered('dueDate >= $0 AND dueDate < $1', today, tomorrow)
      .map(task => task);
  }

  /**
   * Get tasks by project
   */
  static getTasksByProject(projectId: string): Task[] {
    const db = getDatabase();
    const tasks = db.objects<Task>('Task');

    return tasks.filtered('projectId == $0', projectId).map(task => task);
  }

  /**
   * Get tasks by tag
   */
  static getTasksByTag(tag: string): Task[] {
    const db = getDatabase();
    const tasks = db.objects<Task>('Task');

    return tasks.filtered('tags CONTAINS[c] $0', tag).map(task => task);
  }

  /**
   * Update a task
   */
  static updateTask(
    id: Realm.BSON.ObjectId,
    updates: Partial<TaskInput> & { syncedAt?: Date },
  ): Task {
    const db = getDatabase();
    const task = db.objectForPrimaryKey<Task>('Task', id);

    if (!task) {
      throw new Error(`Task with ID ${id} not found`);
    }

    if (
      updates.dueDate &&
      (!(updates.dueDate instanceof Date) || isNaN(updates.dueDate.getTime()))
    ) {
      throw new Error('dueDate must be a valid Date');
    }
    db.write(() => {
      Object.assign(task, {
        ...updates,
        updatedAt: new Date(),
      });
    });

    return task;
  }

  /**
   * Mark task as completed
   */
  static completeTask(id: Realm.BSON.ObjectId): Task {
    return this.updateTask(id, {
      isCompleted: true,
      completedAt: new Date(),
    });
  }

  /**
   * Mark task as incomplete
   */
  static uncompleteTask(id: Realm.BSON.ObjectId): Task {
    return this.updateTask(id, {
      isCompleted: false,
      completedAt: undefined,
    });
  }

  /**
   * Delete a task
   */
  static deleteTask(id: Realm.BSON.ObjectId): void {
    const db = getDatabase();
    const task = db.objectForPrimaryKey<Task>('Task', id);

    if (!task) {
      throw new Error(`Task with ID ${id} not found`);
    }

    db.write(() => {
      db.delete(task);
    });
  }

  /**
   * Delete all tasks from a specific source
   */
  static deleteTasksBySource(
    source: 'todoist' | 'notion' | 'apple-reminders',
  ): number {
    const db = getDatabase();
    const tasks = db.objects<Task>('Task').filtered('source == $0', source);
    const count = tasks.length;

    db.write(() => {
      db.delete(tasks);
    });

    return count;
  }

  /**
   * Sync or update a task from external source
   * Creates new if doesn't exist, updates if it does
   */
  static syncTask(
    externalId: string,
    source: 'todoist' | 'notion' | 'apple-reminders',
    taskData: Omit<TaskInput, 'externalId' | 'source'>,
  ): Task {
    const existingTask = this.getTaskByExternalId(externalId, source);

    if (existingTask) {
      // Update existing task
      return this.updateTask(existingTask._id, {
        ...taskData,
        syncedAt: new Date(),
      });
    } else {
      // Create new task
      return this.createTask({
        externalId,
        source,
        ...taskData,
      });
    }
  }
}
