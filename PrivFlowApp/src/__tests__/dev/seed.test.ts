/* eslint-disable prettier/prettier */
import * as seedModule from '../../dev/seed';

// Mock dependencies
jest.mock('../../database', () => ({
  initializeDatabase: jest.fn().mockResolvedValue(undefined),
}));

jest.mock('../../services/TaskService', () => ({
  TaskService: {
    createTask: jest.fn(),
  },
}));

jest.mock('../../services/CalendarService', () => ({
  CalendarService: {
    createEvent: jest.fn(),
  },
}));

jest.mock('../../services/EmailService', () => ({
  EmailService: {
    createEmail: jest.fn(),
  },
}));

// Mock logger to keep output clean
jest.mock('../../utils/logger', () => ({
  __esModule: true,
  default: {
    info: jest.fn(),
    warn: jest.fn(),
    error: jest.fn(),
    debug: jest.fn(),
  },
}));

describe('seedDevData', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('seeds data when __DEV__ is true', async () => {
    // @ts-expect-error override RN global
    global.__DEV__ = true;
    const { seedDevData } = seedModule;

    await seedDevData();

    const { TaskService } = require('../../services/TaskService');
    const { CalendarService } = require('../../services/CalendarService');
    const { EmailService } = require('../../services/EmailService');

    expect(TaskService.createTask).toHaveBeenCalled();
    expect(CalendarService.createEvent).toHaveBeenCalled();
    expect(EmailService.createEmail).toHaveBeenCalled();
  });

  it('is no-op when __DEV__ is false', async () => {
    // @ts-expect-error override RN global
    global.__DEV__ = false;
    jest.resetModules();
    const fresh = require('../../dev/seed');
    await fresh.seedDevData();

    const { TaskService } = require('../../services/TaskService');
    const { CalendarService } = require('../../services/CalendarService');
    const { EmailService } = require('../../services/EmailService');
    expect(TaskService.createTask).not.toHaveBeenCalled();
    expect(CalendarService.createEvent).not.toHaveBeenCalled();
    expect(EmailService.createEmail).not.toHaveBeenCalled();

    // restore
    // @ts-expect-error restore
    global.__DEV__ = true;
    jest.resetModules();
  });
});
