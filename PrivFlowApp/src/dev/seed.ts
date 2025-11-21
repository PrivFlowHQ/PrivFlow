import { initializeDatabase } from '../database';
import { TaskService } from '../services/TaskService';
import { CalendarService } from '../services/CalendarService';
import { EmailService } from '../services/EmailService';
import logger from '../utils/logger';

export async function seedDevData() {
  if (!__DEV__) return;
  try {
    await initializeDatabase();

    // Seed a handful of tasks
    const now = new Date();
    // Best-effort cleanup to prevent unbounded growth of seed tasks
    try {
      TaskService.deleteTasksBySource('todoist');
    } catch (e) {
      // ignore if none exist yet
    }
    // Richer mix: overdue, due today, upcoming, no-due, completed
    const overdue = new Date(now.getTime() - 24 * 3600 * 1000);
    const today = new Date(now);
    const tomorrow = new Date(now.getTime() + 24 * 3600 * 1000);
    const nextWeek = new Date(now.getTime() + 7 * 24 * 3600 * 1000);

    TaskService.createTask({
      externalId: 'seed-task-overdue',
      source: 'todoist',
      title: 'Follow-up with vendor',
      description: 'Overdue task for insights',
      isCompleted: false,
      dueDate: overdue,
      priority: 2,
      tags: ['seed', 'work'],
    });

    TaskService.createTask({
      externalId: 'seed-task-today',
      source: 'todoist',
      title: 'Prepare weekly summary',
      description: 'Due today to demo insights',
      isCompleted: false,
      dueDate: today,
      priority: 1,
      tags: ['seed'],
    });

    TaskService.createTask({
      externalId: 'seed-task-upcoming',
      source: 'todoist',
      title: 'Plan sprint backlog',
      description: 'Upcoming task (tomorrow)',
      isCompleted: false,
      dueDate: tomorrow,
      priority: 3,
      tags: ['seed', 'planning'],
    });

    TaskService.createTask({
      externalId: 'seed-task-next-week',
      source: 'todoist',
      title: 'Research automation ideas',
      description: 'Due next week',
      isCompleted: false,
      dueDate: nextWeek,
      priority: 4,
      tags: ['seed', 'research'],
    });

    // Completed sample
    TaskService.createTask({
      externalId: 'seed-task-completed',
      source: 'todoist',
      title: 'Submit expense report',
      description: 'Already completed',
      isCompleted: true,
      completedAt: new Date(now.getTime() - 2 * 3600 * 1000),
      priority: 2,
      tags: ['seed'],
    });

    // Clear and seed a few calendar events
    try {
      CalendarService.deleteEventsBySource('google');
    } catch (e) {
      // best-effort cleanup; ignore if collection is empty or not present yet
    }

    for (let i = 1; i <= 5; i++) {
      const start = new Date(now.getTime() + i * 2 * 3600 * 1000);
      const end = new Date(start.getTime() + 60 * 60 * 1000);
      CalendarService.createEvent({
        externalId: `seed-event-${i}`,
        source: 'google',
        title: `Seed Event ${i}`,
        startTime: start,
        endTime: end,
        isAllDay: false,
        status: 'confirmed',
        description: 'Auto-generated event',
      });
    }

    // Seed a few emails (metadata)
    for (let i = 1; i <= 5; i++) {
      EmailService.createEmail({
        externalId: `seed-email-${i}`,
        source: 'gmail',
        subject: `Welcome ${i}`,
        from: 'noreply@example.com',
        to: ['user@example.com'],
        timestamp: new Date(now.getTime() - i * 3600 * 1000),
        isRead: i % 2 === 0,
        isStarred: i % 3 === 0,
        labels: ['seed'],
        hasAttachment: i % 2 === 0,
        isSentByUser: false,
      });
    }

    logger.info('Dev data seeded');
  } catch (error) {
    logger.warn('Dev data seeding failed', { error });
  }
}

export default seedDevData;
