// Private daily journal: client-side API calls, date helpers and the
// social-post draft builder. Only used under /admin.

const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000';

// ─── Types ────────────────────────────────────────────────────────────────────

export interface PlanItem {
  id?: number;
  text: string;
  done: boolean;
}

export interface DayLog {
  id: number;
  date: string; // ISO, UTC midnight
  intention: string | null;
  review: string | null;
  mistakes: string | null;
  improvements: string | null;
  focus: number | null;
  shareDraft: string | null;
  items: PlanItem[];
  updatedAt: string;
}

export type DayPayload = Partial<Omit<DayLog, 'id' | 'date' | 'items' | 'updatedAt'>> & {
  items?: { text: string; done: boolean }[];
};

export interface JournalStats {
  days: number;
  to: string;
  daysPlanned: number;
  daysReviewed: number;
  unreviewed: string[];
  tasksPlanned: number;
  tasksDone: number;
  completionRate: number | null;
  averageFocus: number | null;
  reviewStreak: number;
  series: {
    date: string;
    planned: number;
    done: number;
    focus: number | null;
    reviewed: boolean;
  }[];
}

// ─── API ──────────────────────────────────────────────────────────────────────

async function call<T>(path: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(`${BASE_URL}/api/journal${path}`, {
    ...init,
    headers: { 'Content-Type': 'application/json', ...init.headers },
    credentials: 'include',
    cache: 'no-store',
  });
  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: res.statusText }));
    const message = Array.isArray(error.message) ? error.message.join(', ') : error.message;
    throw new Error(message ?? `Request failed: ${res.status}`);
  }
  if (res.status === 204) return undefined as T;
  return res.json() as Promise<T>;
}

export async function getDay(date: string): Promise<DayLog | null> {
  const { day } = await call<{ day: DayLog | null }>(`/${date}`);
  return day;
}

export function saveDay(date: string, payload: DayPayload): Promise<DayLog> {
  return call(`/${date}`, { method: 'PUT', body: JSON.stringify(payload) });
}

export function getRecentDays(to: string, days = 30): Promise<DayLog[]> {
  return call(`?to=${to}&days=${days}`);
}

export function getStats(to: string, days = 30): Promise<JournalStats> {
  return call(`/stats?to=${to}&days=${days}`);
}

// ─── Dates (always the writer's local calendar day) ──────────────────────────

export const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export function todayKey(): string {
  const now = new Date();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${m}-${d}`;
}

export function addDays(key: string, n: number): string {
  const date = new Date(`${key}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + n);
  return date.toISOString().slice(0, 10);
}

export function formatDay(key: string, style: 'long' | 'short' = 'long'): string {
  return new Date(`${key}T00:00:00Z`).toLocaleDateString('en-US', {
    timeZone: 'UTC',
    weekday: style === 'long' ? 'long' : 'short',
    month: style === 'long' ? 'long' : 'short',
    day: 'numeric',
  });
}

export const dayKeyOf = (log: Pick<DayLog, 'date'>) => log.date.slice(0, 10);

// ─── Share drafts ─────────────────────────────────────────────────────────────

export const X_LIMIT = 280;

interface DraftSource {
  date: string;
  intention: string;
  items: PlanItem[];
  review: string;
  mistakes: string;
  improvements: string;
}

const firstSentence = (text: string) =>
  text.trim().split(/(?<=[.!?])\s+|\n/)[0]?.trim() ?? '';

export function buildLinkedInDraft(src: DraftSource): string {
  const done = src.items.filter((i) => i.done && i.text.trim());
  const open = src.items.filter((i) => !i.done && i.text.trim());
  const parts: string[] = [`${formatDay(src.date)}: what I planned vs. what happened.`];

  if (src.intention.trim()) parts.push(`The goal: ${src.intention.trim()}`);
  if (done.length) parts.push(`Got done:\n${done.map((i) => `- ${i.text.trim()}`).join('\n')}`);
  if (open.length) parts.push(`Didn't get to:\n${open.map((i) => `- ${i.text.trim()}`).join('\n')}`);
  if (src.review.trim()) parts.push(src.review.trim());
  if (src.mistakes.trim()) parts.push(`Where it slipped: ${src.mistakes.trim()}`);
  if (src.improvements.trim()) parts.push(`What I'll change: ${src.improvements.trim()}`);
  parts.push('#buildinpublic');
  return parts.join('\n\n');
}

export function buildXDraft(src: DraftSource): string {
  const planned = src.items.filter((i) => i.text.trim()).length;
  const done = src.items.filter((i) => i.done && i.text.trim()).length;
  const lines = [
    planned ? `Today: ${done}/${planned} planned tasks done.` : 'Today, in short:',
    src.intention.trim() && `Goal: ${src.intention.trim()}`,
    src.improvements.trim() && `Lesson: ${firstSentence(src.improvements)}`,
  ].filter(Boolean) as string[];

  let text = lines.join('\n');
  if (text.length > X_LIMIT) text = `${text.slice(0, X_LIMIT - 1).trimEnd()}…`;
  return text;
}
