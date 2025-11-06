import Realm from 'realm';
import { TaskService } from '../../services/TaskService';
import {
  initializeDatabase,
  closeDatabase,
  clearDatabase,
} from '../../database';

describe('TaskService', () => {
  beforeAll(async () => {
    await initializeDatabase();
  });

  afterAll(() => {
    closeDatabase();
  });

  beforeEach(() => {
    clearDatabase();
  });

  describe('createTask', () => {
    it('should create a task successfully', () => {
      const taskData = {
        externalId: 'todoist-task-123',
        source: 'todoist' as const,
        title: 'Complete project report',
        description: 'Finalize Q4 analysis',
        dueDate: new Date('2025-11-10T17:00:00'),
        priority: 2,
        isCompleted: false,
        tags: ['work', 'urgent'],
        projectId: 'proj-123',
        projectName: 'Q4 Planning',
      };

      const task = TaskService.createTask(taskData);

      expect(task).toBeDefined();
      expect(task._id).toBeInstanceOf(Realm.BSON.ObjectId);
      expect(task.title).toBe('Complete project report');
      expect(task.priority).toBe(2);
      expect(task.tags).toHaveLength(2);
      expect(task.isCompleted).toBe(false);
    });
  });

  describe('getAllTasks', () => {
    it('should return all tasks', () => {
      TaskService.createTask({
        externalId: 'task-1',
        source: 'todoist',
        title: 'Task 1',
        isCompleted: false,
      });

      TaskService.createTask({
        externalId: 'task-2',
        source: 'notion',
        title: 'Task 2',
        isCompleted: false,
      });

      const tasks = TaskService.getAllTasks();
      expect(tasks.length).toBe(2);
    });
  });

  describe('getIncompleteTasks', () => {
    it('should return only incomplete tasks', () => {
      TaskService.createTask({
        externalId: 'incomplete',
        source: 'todoist',
        title: 'Incomplete Task',
        isCompleted: false,
      });

      TaskService.createTask({
        externalId: 'complete',
        source: 'todoist',
        title: 'Complete Task',
        isCompleted: true,
        completedAt: new Date(),
      });

      const incomplete = TaskService.getIncompleteTasks();
      expect(incomplete.length).toBe(1);
      expect(incomplete[0].title).toBe('Incomplete Task');
    });
  });

  describe('getCompletedTasks', () => {
    it('should return only completed tasks', () => {
      TaskService.createTask({
        externalId: 'incomplete',
        source: 'todoist',
        title: 'Incomplete Task',
        isCompleted: false,
      });

      TaskService.createTask({
        externalId: 'complete',
        source: 'todoist',
        title: 'Complete Task',
        isCompleted: true,
        completedAt: new Date(),
      });

      const completed = TaskService.getCompletedTasks();
      expect(completed.length).toBe(1);
      expect(completed[0].title).toBe('Complete Task');
    });
  });

  describe('getTasksByPriority', () => {
    it('should return tasks with specific priority', () => {
      TaskService.createTask({
        externalId: 'high-priority',
        source: 'todoist',
        title: 'High Priority',
        priority: 1,
        isCompleted: false,
      });

      TaskService.createTask({
        externalId: 'low-priority',
        source: 'todoist',
        title: 'Low Priority',
        priority: 4,
        isCompleted: false,
      });

      const highPriority = TaskService.getTasksByPriority(1);
      expect(highPriority.length).toBe(1);
      expect(highPriority[0].title).toBe('High Priority');
    });
  });

  describe('getOverdueTasks', () => {
    it('should return only overdue incomplete tasks', () => {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);

      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);

      TaskService.createTask({
        externalId: 'overdue',
        source: 'todoist',
        title: 'Overdue Task',
        dueDate: yesterday,
        isCompleted: false,
      });

      TaskService.createTask({
        externalId: 'upcoming',
        source: 'todoist',
        title: 'Upcoming Task',
        dueDate: tomorrow,
        isCompleted: false,
      });

      TaskService.createTask({
        externalId: 'overdue-completed',
        source: 'todoist',
        title: 'Overdue but Completed',
        dueDate: yesterday,
        isCompleted: true,
        completedAt: new Date(),
      });

      const overdue = TaskService.getOverdueTasks();
      expect(overdue.length).toBe(1);
      expect(overdue[0].title).toBe('Overdue Task');
    });
  });

  describe('getTasksDueToday', () => {
    it('should return tasks due today', () => {
      const today = new Date();
      today.setHours(15, 0, 0, 0);

      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);

      TaskService.createTask({
        externalId: 'today',
        source: 'todoist',
        title: 'Due Today',
        dueDate: today,
        isCompleted: false,
      });

      TaskService.createTask({
        externalId: 'tomorrow',
        source: 'todoist',
        title: 'Due Tomorrow',
        dueDate: tomorrow,
        isCompleted: false,
      });

      const todayTasks = TaskService.getTasksDueToday();
      expect(todayTasks.length).toBe(1);
      expect(todayTasks[0].title).toBe('Due Today');
    });
  });

  describe('getTasksByProject', () => {
    it('should return tasks from specific project', () => {
      TaskService.createTask({
        externalId: 'task-proj-1',
        source: 'notion',
        title: 'Project 1 Task',
        projectId: 'proj-1',
        projectName: 'Project One',
        isCompleted: false,
      });

      TaskService.createTask({
        externalId: 'task-proj-2',
        source: 'notion',
        title: 'Project 2 Task',
        projectId: 'proj-2',
        projectName: 'Project Two',
        isCompleted: false,
      });

      const proj1Tasks = TaskService.getTasksByProject('proj-1');
      expect(proj1Tasks.length).toBe(1);
      expect(proj1Tasks[0].projectName).toBe('Project One');
    });
  });

  describe('getTasksByTag', () => {
    it('should return tasks with specific tag', () => {
      TaskService.createTask({
        externalId: 'task-with-tag',
        source: 'todoist',
        title: 'Task with Tag',
        tags: ['urgent', 'work'],
        isCompleted: false,
      });

      TaskService.createTask({
        externalId: 'task-without-tag',
        source: 'todoist',
        title: 'Task without Tag',
        tags: ['personal'],
        isCompleted: false,
      });

      const urgentTasks = TaskService.getTasksByTag('urgent');
      expect(urgentTasks.length).toBe(1);
      expect(urgentTasks[0].title).toBe('Task with Tag');
    });
  });

  describe('updateTask', () => {
    it('should update a task successfully', () => {
      const task = TaskService.createTask({
        externalId: 'update-test',
        source: 'todoist',
        title: 'Original',
        isCompleted: false,
      });

      const updated = TaskService.updateTask(task._id, {
        title: 'Updated',
        description: 'New description',
        priority: 1,
      });

      expect(updated.title).toBe('Updated');
      expect(updated.description).toBe('New description');
      expect(updated.priority).toBe(1);
    });
  });

  describe('completeTask', () => {
    it('should mark task as completed with completion date', () => {
      const task = TaskService.createTask({
        externalId: 'complete-test',
        source: 'todoist',
        title: 'Task to Complete',
        isCompleted: false,
      });

      const completed = TaskService.completeTask(task._id);

      expect(completed.isCompleted).toBe(true);
      expect(completed.completedAt).toBeInstanceOf(Date);
    });
  });

  describe('uncompleteTask', () => {
    it('should mark task as incomplete', () => {
      const task = TaskService.createTask({
        externalId: 'uncomplete-test',
        source: 'todoist',
        title: 'Task to Uncomplete',
        isCompleted: true,
        completedAt: new Date(),
      });

      const uncompleted = TaskService.uncompleteTask(task._id);

      expect(uncompleted.isCompleted).toBe(false);
      expect(uncompleted.completedAt).toBeUndefined();
    });
  });

  describe('deleteTask', () => {
    it('should delete a task successfully', () => {
      const task = TaskService.createTask({
        externalId: 'delete-test',
        source: 'todoist',
        title: 'To Delete',
        isCompleted: false,
      });

      TaskService.deleteTask(task._id);

      const allTasks = TaskService.getAllTasks();
      expect(allTasks.length).toBe(0);
    });
  });

  describe('syncTask', () => {
    it('should create new task if not exists', () => {
      const synced = TaskService.syncTask('sync-123', 'todoist', {
        title: 'Synced Task',
        isCompleted: false,
      });

      expect(synced.externalId).toBe('sync-123');
      expect(synced.title).toBe('Synced Task');
    });

    it('should update existing task if already exists', () => {
      TaskService.syncTask('sync-456', 'todoist', {
        title: 'Original',
        isCompleted: false,
      });

      const updated = TaskService.syncTask('sync-456', 'todoist', {
        title: 'Updated',
        isCompleted: true,
        completedAt: new Date(),
      });

      expect(updated.title).toBe('Updated');
      expect(updated.isCompleted).toBe(true);

      const allTasks = TaskService.getAllTasks();
      expect(allTasks.length).toBe(1);
    });
  });

  describe('deleteTasksBySource', () => {
    it('should delete all tasks from specific source', () => {
      TaskService.createTask({
        externalId: 'todoist-1',
        source: 'todoist',
        title: 'Todoist Task',
        isCompleted: false,
      });

      TaskService.createTask({
        externalId: 'notion-1',
        source: 'notion',
        title: 'Notion Task',
        isCompleted: false,
      });

      const deletedCount = TaskService.deleteTasksBySource('todoist');
      expect(deletedCount).toBe(1);

      const remaining = TaskService.getAllTasks();
      expect(remaining.length).toBe(1);
      expect(remaining[0].source).toBe('notion');
    });
  });
});
