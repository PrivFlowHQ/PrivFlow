import { CalendarService } from './CalendarService';
import { TaskService } from './TaskService';
import { EmailService } from './EmailService';

export type Insight = {
  id: string;
  title: string;
  subtitle?: string;
  severity?: 'info' | 'warn' | 'success' | 'error';
};

function isToday(d: Date) {
  const t = new Date();
  return (
    d.getFullYear() === t.getFullYear() &&
    d.getMonth() === t.getMonth() &&
    d.getDate() === t.getDate()
  );
}

function minutesBetween(a: Date, b: Date) {
  return Math.max(0, Math.round((b.getTime() - a.getTime()) / 60000));
}

export const InsightsService = {
  computeCalendarInsights(): Insight[] {
    const events = CalendarService.getAllEventsSnapshot();
    const todayEvents = events
      .filter(e => isToday(e.startTime) || isToday(e.endTime))
      .sort((a, b) => a.startTime.getTime() - b.startTime.getTime());

    // Meeting load & total minutes
    const totalMinutes = todayEvents.reduce(
      (acc, e) => acc + minutesBetween(e.startTime, e.endTime),
      0,
    );

    // Overlaps count (naive O(n^2), fine for small dev data)
    let overlaps = 0;
    for (let i = 0; i < todayEvents.length; i++) {
      for (let j = i + 1; j < todayEvents.length; j++) {
        const a = todayEvents[i];
        const b = todayEvents[j];
        if (a.endTime > b.startTime && a.startTime < b.endTime) overlaps++;
      }
    }

    // Longest free block within 09:00-17:00 today
    const workStart = new Date();
    workStart.setHours(9, 0, 0, 0);
    const workEnd = new Date();
    workEnd.setHours(17, 0, 0, 0);
    let last = new Date(workStart);
    let longest = 0;
    for (const e of todayEvents) {
      if (e.startTime > last) {
        longest = Math.max(longest, minutesBetween(last, e.startTime));
      }
      if (e.endTime > last) last = e.endTime;
    }
    if (workEnd > last)
      longest = Math.max(longest, minutesBetween(last, workEnd));

    const insights: Insight[] = [];
    insights.push({
      id: 'calendar-load',
      title: `${todayEvents.length} meetings today`,
      subtitle: `${Math.round(totalMinutes / 60)}h total`,
      severity: todayEvents.length >= 5 ? 'warn' : 'info',
    });
    if (overlaps > 0) {
      insights.push({
        id: 'calendar-overlaps',
        title: `${overlaps} overlapping meeting${overlaps > 1 ? 's' : ''}`,
        severity: 'warn',
      });
    }
    insights.push({
      id: 'calendar-focus',
      title:
        longest >= 60 ? 'Good focus block available' : 'Limited focus time',
      subtitle: `${longest} min free today`,
      severity: longest >= 120 ? 'success' : longest >= 60 ? 'info' : 'warn',
    });

    return insights;
  },

  computeEmailInsights(): Insight[] {
    const emails = EmailService.getAllEmailsSnapshot();
    const now = new Date();
    const startOfToday = new Date(now);
    startOfToday.setHours(0, 0, 0, 0);

    const unread = emails.filter(e => !e.isRead);
    const withAttachments = emails.filter(e => e.hasAttachment);
    const todayNew = emails.filter(e => e.timestamp >= startOfToday);

    // Heuristic "action required" based on subject hints
    const urgentKeywords =
      /(urgent|asap|action required|payment due|invoice|failed|alert|security|confirm)/i;
    const actionRequired = unread.filter(e => urgentKeywords.test(e.subject));

    // Frequent senders top 1-2
    const counts: Record<string, number> = {};
    for (const e of emails) counts[e.from] = (counts[e.from] || 0) + 1;
    const topSenders = Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 2)
      .map(([sender, count]) => `${sender} (${count})`)
      .join(', ');

    const insights: Insight[] = [];
    insights.push({
      id: 'email-unread',
      title: `${unread.length} unread`,
      severity: unread.length > 50 ? 'warn' : 'info',
    });
    if (actionRequired.length) {
      insights.push({
        id: 'email-action-required',
        title: `${actionRequired.length} need attention`,
        subtitle: 'e.g., invoices, confirmations, urgent',
        severity: 'warn',
      });
    }
    if (topSenders) {
      insights.push({
        id: 'email-top-senders',
        title: `Top senders`,
        subtitle: topSenders,
        severity: 'info',
      });
    }
    if (withAttachments.length) {
      insights.push({
        id: 'email-attachments',
        title: `${withAttachments.length} with attachments`,
        severity: 'info',
      });
    }
    insights.push({
      id: 'email-today',
      title: `${todayNew.length} new today`,
      severity: 'info',
    });

    return insights;
  },

  computeTaskInsights(): Insight[] {
    const overdue = TaskService.getOverdueTasks();
    const dueToday = TaskService.getTasksDueToday();
    const incomplete = TaskService.getIncompleteTasks();

    const insights: Insight[] = [];
    if (overdue.length)
      insights.push({
        id: 'tasks-overdue',
        title: `${overdue.length} overdue`,
        severity: 'warn',
      });

    insights.push({
      id: 'tasks-today',
      title: `${dueToday.length} due today`,
      severity: 'info',
    });

    insights.push({
      id: 'tasks-backlog',
      title: `${incomplete.length} open tasks`,
      severity: incomplete.length > 20 ? 'warn' : 'info',
    });

    return insights;
  },
};
