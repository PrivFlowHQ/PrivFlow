import Realm from 'realm';
import { TaskService } from '../../services/TaskService';
import {
  initializeDatabase,
  clearDatabase,
  closeDatabase,
} from '../../database';

describe('TaskService extras', () => {
  beforeAll(async () => {
    await initializeDatabase();
  });
  afterAll(() => closeDatabase());
  beforeEach(() => clearDatabase());

  it('create, get by id and by source', () => {
    const t1 = TaskService.createTask({
      externalId: 't1',
      source: 'todoist',
      title: 'A',
      dueDate: new Date(Date.now() + 86400000),
      isCompleted: false,
      priority: 1,
      tags: [],
      description: 'x',
    });

    expect(TaskService.getTaskById(t1._id)?._id.toString()).toBe(
      t1._id.toString(),
    );

    // seed more
    for (let i = 0; i < 5; i++) {
      TaskService.createTask({
        externalId: `ext-${i}`,
        source: i % 2 === 0 ? 'todoist' : 'notion',
        title: `T${i}`,
        dueDate: new Date(Date.now() + i * 1000),
        isCompleted: i % 3 === 0,
        priority: (i % 4) + 1,
        tags: i % 2 === 0 ? ['work'] : ['home'],
        description: 'd',
      });
    }

    expect(TaskService.getTasksBySource('todoist').length).toBeGreaterThan(0);
  });

  it('query helpers: overdue, dueToday, search, pages', () => {
    const today = new Date();
    const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000);

    TaskService.createTask({
      externalId: 'o1',
      source: 'notion',
      title: 'Pay bill',
      dueDate: yesterday,
      isCompleted: false,
      priority: 2,
      tags: ['finance'],
      description: 'late',
    });
    TaskService.createTask({
      externalId: 't1',
      source: 'notion',
      title: 'Meet friend',
      dueDate: today,
      isCompleted: false,
      priority: 3,
      tags: ['social'],
      description: 'today',
    });
    TaskService.createTask({
      externalId: 'tm',
      source: 'todoist',
      title: 'Groceries',
      dueDate: tomorrow,
      isCompleted: false,
      priority: 1,
      tags: ['home'],
      description: 'tomorrow',
    });

    expect(TaskService.getOverdueTasks().length).toBeGreaterThanOrEqual(1);
    expect(TaskService.getTasksDueToday().length).toBeGreaterThanOrEqual(1);
    expect(TaskService.getTasksByTag('home').length).toBeGreaterThan(0);

    const page = TaskService.getTasksPage({ offset: 0, limit: 2 });
    expect(page.length).toBe(2);
  });

  it('update validations, toggle complete, delete', () => {
    const t = TaskService.createTask({
      externalId: 'x',
      source: 'todoist',
      title: 'Title',
      dueDate: new Date(Date.now() + 86400000),
      isCompleted: false,
      priority: 1,
      tags: [],
      description: '',
    });

    // invalid due date
    expect(() =>
      TaskService.updateTask(t._id, {
        // force invalid date while avoiding `any`
        dueDate: new Date('invalid') as unknown as Date,
      }),
    ).toThrow('dueDate must be a valid Date');

    // toggle complete
    const completed = TaskService.completeTask(t._id);
    expect(completed.isCompleted).toBe(true);
    const uncompleted = TaskService.uncompleteTask(t._id);
    expect(uncompleted.isCompleted).toBe(false);

    // delete not found
    expect(() => TaskService.deleteTask(new Realm.BSON.ObjectId())).toThrow(
      'not found',
    );

    // delete by source returns count
    const count = TaskService.deleteTasksBySource('todoist');
    expect(count).toBeGreaterThan(0);
  });
});
