import { initializeDatabase, closeDatabase } from '../../database';
import logger from '../../utils/logger';

jest.mock('../../utils/logger', () => ({
  __esModule: true,
  default: {
    info: jest.fn(),
    warn: jest.fn(),
    error: jest.fn(),
    debug: jest.fn(),
  },
}));

describe('Database Initialization', () => {
  afterAll(() => {
    try {
      closeDatabase();
    } catch {}
  });

  it('initializes encrypted Realm successfully and logs', async () => {
    const realm = await initializeDatabase();
    expect(realm).toBeTruthy();
    expect(logger.info).toHaveBeenCalledWith(
      'PrivFlow database initialized with AES-256 encryption',
    );
  });
});
