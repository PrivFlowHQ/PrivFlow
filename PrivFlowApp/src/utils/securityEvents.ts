import logger from './logger';

export type SecurityEventType =
  | 'biometric.success'
  | 'biometric.failure'
  | 'biometric.lockout'
  | 'navigation.restore'
  | 'navigation.incompatibleCleared'
  | 'db.init.success'
  | 'db.init.failure'
  | 'db.migration';

export interface SecurityEventPayload {
  ts?: string; // ISO 8601 timestamp; auto-filled if absent
  actor?: 'user' | 'system';
  // Keep payloads minimal and non-PII
  [key: string]: unknown;
}

type Listener = (payload: SecurityEventPayload) => void;

class SecurityEventsClass {
  private listeners: Record<string, Set<Listener>> = {};

  on(type: SecurityEventType, listener: Listener): () => void {
    if (!this.listeners[type]) this.listeners[type] = new Set();
    this.listeners[type].add(listener);
    return () => this.off(type, listener);
  }

  off(type: SecurityEventType, listener: Listener): void {
    this.listeners[type]?.delete(listener);
  }

  emitEvent(type: SecurityEventType, payload: SecurityEventPayload = {}): void {
    const event: SecurityEventPayload = {
      ts: new Date().toISOString(),
      actor: 'system',
      ...payload,
    };
    // Notify listeners
    this.listeners[type]?.forEach(l => {
      try {
        l(event);
      } catch (e) {
        logger.warn('[event] listener error', { type, error: e });
      }
    });
    // Structured debug log for dev visibility
    logger.debug(`[event] ${type}`, event);
  }
}

export const SecurityEvents = new SecurityEventsClass();
export default SecurityEvents;
