'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { toast } from 'sonner';
import {
  addDays,
  dayKeyOf,
  formatDay,
  getRecentDays,
  getStats,
  todayKey,
  type DayLog,
  type JournalStats,
} from '@/lib/journal';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

function Stat({ label, value, note }: { label: string; value: string; note?: string }) {
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <div className="text-xs text-muted-foreground">{label}</div>
      <div className="mt-1 text-2xl font-semibold tabular-nums">{value}</div>
      {note && <div className="mt-0.5 text-xs text-muted-foreground">{note}</div>}
    </div>
  );
}

export default function JournalOverview() {
  const [today] = useState(todayKey);
  const [stats, setStats] = useState<JournalStats | null>(null);
  const [days, setDays] = useState<DayLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getStats(today, 30), getRecentDays(addDays(today, 1), 31)])
      .then(([s, d]) => {
        setStats(s);
        setDays(d);
      })
      .catch((err) => toast.error(err instanceof Error ? err.message : 'Could not load the journal'))
      .finally(() => setLoading(false));
  }, [today]);

  const todayLog = days.find((d) => dayKeyOf(d) === today);
  const tomorrowLog = days.find((d) => dayKeyOf(d) === addDays(today, 1));
  const todayPrompt = !todayLog?.items.length
    ? 'Plan today'
    : !todayLog.review
      ? 'Review today'
      : 'Open today';

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold">Journal</h1>
          <p className="text-sm text-muted-foreground">
            Plan the day, review it at night. Private to you.
          </p>
        </div>
        <div className="flex gap-2">
          <Link
            href={`/admin/journal/${addDays(today, 1)}`}
            className={buttonVariants({ variant: 'outline' })}
          >
            {tomorrowLog?.items.length ? 'Tomorrow’s plan' : 'Plan tomorrow'}
          </Link>
          <Link href={`/admin/journal/${today}`} className={buttonVariants()}>
            {todayPrompt}
          </Link>
        </div>
      </div>

      {loading || !stats ? (
        <p className="py-16 text-center text-muted-foreground">{loading ? 'Loading…' : 'Nothing to show.'}</p>
      ) : (
        <>
          <section className="space-y-3">
            <h2 className="text-sm font-medium text-muted-foreground">Last 30 days</h2>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              <Stat
                label="Planned tasks done"
                value={stats.completionRate === null ? '–' : `${stats.completionRate}%`}
                note={`${stats.tasksDone} of ${stats.tasksPlanned}`}
              />
              <Stat
                label="Days reviewed"
                value={`${stats.daysReviewed}`}
                note={`of ${stats.daysPlanned} planned`}
              />
              <Stat
                label="Review streak"
                value={`${stats.reviewStreak} ${stats.reviewStreak === 1 ? 'day' : 'days'}`}
              />
              <Stat
                label="Average focus"
                value={stats.averageFocus === null ? '–' : `${stats.averageFocus} / 5`}
              />
            </div>

            {/* One column per day: bar = share of planned tasks done; dim = not reviewed. */}
            <div className="rounded-xl border border-border bg-card p-4">
              <div className="flex h-24 items-end gap-1" role="list" aria-label="Tasks done per day">
                {stats.series.map((d) => {
                  const ratio = d.planned ? d.done / d.planned : 0;
                  return (
                    <Link
                      key={d.date}
                      href={`/admin/journal/${d.date}`}
                      role="listitem"
                      title={`${formatDay(d.date, 'short')}: ${d.planned ? `${d.done}/${d.planned} done` : 'no plan'}${d.reviewed ? ', reviewed' : ''}`}
                      className="group flex h-full flex-1 flex-col justify-end rounded-sm hover:bg-muted"
                    >
                      <div
                        className={cn(
                          'w-full rounded-sm',
                          !d.planned ? 'bg-border' : d.reviewed ? 'bg-primary' : 'bg-primary/35',
                          d.date === today && 'ring-1 ring-foreground/60',
                        )}
                        style={{ height: d.planned ? `${Math.max(ratio * 100, 6)}%` : '3px' }}
                      />
                    </Link>
                  );
                })}
              </div>
              <div className="mt-2 flex justify-between text-xs text-muted-foreground">
                <span>{formatDay(stats.series[0].date, 'short')}</span>
                <span>Bright = reviewed · faded = planned only · flat = no plan</span>
                <span>Today</span>
              </div>
            </div>

            {stats.unreviewed.length > 0 && (
              <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-4 text-sm">
                <p className="font-medium">
                  {stats.unreviewed.length} planned {stats.unreviewed.length === 1 ? 'day was' : 'days were'} never reviewed
                </p>
                <p className="mt-1 text-muted-foreground">
                  Close the loop while you still remember:{' '}
                  {stats.unreviewed.slice(-5).reverse().map((date, i) => (
                    <span key={date}>
                      {i > 0 && ', '}
                      <Link href={`/admin/journal/${date}`} className="text-foreground underline underline-offset-2">
                        {formatDay(date, 'short')}
                      </Link>
                    </span>
                  ))}
                </p>
              </div>
            )}
          </section>

          <section className="space-y-3">
            <h2 className="text-sm font-medium text-muted-foreground">Entries</h2>
            {days.length === 0 ? (
              <p className="rounded-xl border border-dashed border-border py-12 text-center text-muted-foreground">
                No entries yet. Start with today’s plan.
              </p>
            ) : (
              <ul className="divide-y divide-border rounded-xl border border-border bg-card">
                {days.map((d) => {
                  const key = dayKeyOf(d);
                  const done = d.items.filter((i) => i.done).length;
                  return (
                    <li key={d.id}>
                      <Link
                        href={`/admin/journal/${key}`}
                        className="flex items-center gap-4 px-4 py-3 hover:bg-muted/50"
                      >
                        <span className="w-28 shrink-0 text-sm font-medium">
                          {key === today ? 'Today' : formatDay(key, 'short')}
                        </span>
                        <span className="min-w-0 flex-1 truncate text-sm text-muted-foreground">
                          {d.intention || d.review || 'No goal written'}
                        </span>
                        <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
                          {d.items.length > 0 && `${done}/${d.items.length}`}
                          {d.focus && ` · focus ${d.focus}`}
                        </span>
                        {key < today && (
                          <span
                            className={cn(
                              'shrink-0 rounded-full px-2 py-0.5 text-xs',
                              d.review ? 'bg-primary/15 text-primary' : 'bg-amber-500/15 text-amber-400',
                            )}
                          >
                            {d.review ? 'Reviewed' : 'No review'}
                          </span>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </>
      )}
    </div>
  );
}
