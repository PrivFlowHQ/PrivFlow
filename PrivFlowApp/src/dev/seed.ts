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
    for (let i = 1; i <= 5; i++) {
      TaskService.createTask({
        externalId: `seed-task-${i}`,
        source: 'todoist',
        title: `Seed Task ${i}`,
        description: `Auto-generated task ${i}`,
        isCompleted: false,
        dueDate: new Date(now.getTime() + i * 24 * 3600 * 1000),
        priority: (i % 4) + 1,
        tags: i % 2 ? ['seed'] : ['seed', 'home'],
      });
    }

    // Seed a couple of events
    for (let i = 1; i <= 3; i++) {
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
