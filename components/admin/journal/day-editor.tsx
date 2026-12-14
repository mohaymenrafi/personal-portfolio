'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Copy } from 'lucide-react';
import { toast } from 'sonner';
import {
  addDays,
  buildLinkedInDraft,
  buildXDraft,
  formatDay,
  getDay,
  saveDay,
  todayKey,
  X_LIMIT,
  type DayLog,
  type PlanItem,
} from '@/lib/journal';
import { Button, buttonVariants } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import TaskList from './task-list';

interface DayFields {
  intention: string;
  items: PlanItem[];
  review: string;
  mistakes: string;
  improvements: string;
  focus: number | null;
  shareDraft: string;
}

const EMPTY: DayFields = {
  intention: '',
  items: [],
  review: '',
  mistakes: '',
  improvements: '',
  focus: null,
  shareDraft: '',
};

function toFields(log: DayLog | null): DayFields {
  if (!log) return EMPTY;
  return {
    intention: log.intention ?? '',
    items: log.items.map(({ id, text, done }) => ({ id, text, done })),
    review: log.review ?? '',
    mistakes: log.mistakes ?? '',
    improvements: log.improvements ?? '',
    focus: log.focus,
    shareDraft: log.shareDraft ?? '',
  };
}

const orNull = (s: string) => (s.trim() ? s.trim() : null);

function Section({
  title,
  hint,
  children,
}: {
  title: string;
  hint: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-4 rounded-xl border border-border bg-card p-5">
      <div>
        <h2 className="font-semibold">{title}</h2>
        <p className="text-sm text-muted-foreground">{hint}</p>
      </div>
      {children}
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block space-y-1.5">
      <span className="text-sm font-medium">{label}</span>
      {children}
    </label>
  );
}

export default function DayEditor({ date }: { date: string }) {
  const tomorrow = addDays(date, 1);
  const today = todayKey();
  const isFuture = date > today;

  const [loading, setLoading] = useState(true);
  const [day, setDay] = useState<DayFields>(EMPTY);
  const [next, setNext] = useState<Pick<DayFields, 'intention' | 'items'>>(EMPTY);
  const [dirty, setDirty] = useState({ day: false, next: false });
  const [saving, setSaving] = useState<'day' | 'next' | null>(null);

  useEffect(() => {
    // The page remounts this component per date (key={date}), so the
    // initial loading=true covers every load.
    let cancelled = false;
    Promise.all([getDay(date), getDay(tomorrow)])
      .then(([current, following]) => {
        if (cancelled) return;
        setDay(toFields(current));
        setNext(toFields(following));
        setDirty({ day: false, next: false });
      })
      .catch((err) => toast.error(err instanceof Error ? err.message : 'Could not load the day'))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [date, tomorrow]);

  const editDay = (patch: Partial<DayFields>) => {
    setDay((d) => ({ ...d, ...patch }));
    setDirty((s) => ({ ...s, day: true }));
  };
  const editNext = (patch: Partial<Pick<DayFields, 'intention' | 'items'>>) => {
    setNext((n) => ({ ...n, ...patch }));
    setDirty((s) => ({ ...s, next: true }));
  };

  const saveCurrent = useCallback(async () => {
    setSaving('day');
    try {
      const saved = await saveDay(date, {
        intention: orNull(day.intention),
        review: orNull(day.review),
        mistakes: orNull(day.mistakes),
        improvements: orNull(day.improvements),
        focus: day.focus,
        shareDraft: orNull(day.shareDraft),
        items: day.items
          .filter((i) => i.text.trim())
          .map(({ text, done }) => ({ text, done })),
      });
      setDay(toFields(saved));
      setDirty((s) => ({ ...s, day: false }));
      toast.success('Day saved');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Save failed');
    } finally {
      setSaving(null);
    }
  }, [date, day]);

  async function saveNext() {
    setSaving('next');
    try {
      const saved = await saveDay(tomorrow, {
        intention: orNull(next.intention),
        items: next.items
          .filter((i) => i.text.trim())
          .map(({ text, done }) => ({ text, done })),
      });
      setNext(toFields(saved));
      setDirty((s) => ({ ...s, next: false }));
      toast.success(`Plan for ${formatDay(tomorrow, 'short')} saved`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Save failed');
    } finally {
      setSaving(null);
    }
  }

  // Cmd/Ctrl+S saves the day; warn before leaving with unsaved changes.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 's') {
        e.preventDefault();
        if (dirty.day) void saveCurrent();
      }
    };
    const onLeave = (e: BeforeUnloadEvent) => {
      if (dirty.day || dirty.next) e.preventDefault();
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('beforeunload', onLeave);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('beforeunload', onLeave);
    };
  }, [dirty, saveCurrent]);

  const unfinished = day.items.filter((i) => !i.done && i.text.trim());
  const carryable = unfinished.filter(
    (i) => !next.items.some((n) => n.text.trim().toLowerCase() === i.text.trim().toLowerCase()),
  );
  const doneCount = day.items.filter((i) => i.done).length;
  const draftSource = { date, ...day };

  return (
    <div className="space-y-6 pb-24">
      {/* Day navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <Link href="/admin/journal" className="text-sm text-muted-foreground hover:text-foreground">
            ← Journal
          </Link>
          <h1 className="text-2xl font-semibold">{formatDay(date)}</h1>
        </div>
        <div className="flex items-center gap-1">
          <Link
            href={`/admin/journal/${addDays(date, -1)}`}
            className={buttonVariants({ variant: 'outline', size: 'icon' })}
            aria-label="Previous day"
          >
            <ChevronLeft className="size-4" />
          </Link>
          {date !== today && (
            <Link href={`/admin/journal/${today}`} className={buttonVariants({ variant: 'outline', size: 'sm' })}>
              Today
            </Link>
          )}
          <Link
            href={`/admin/journal/${tomorrow}`}
            className={buttonVariants({ variant: 'outline', size: 'icon' })}
            aria-label="Next day"
          >
            <ChevronRight className="size-4" />
          </Link>
        </div>
      </div>

      {loading ? (
        <p className="py-16 text-center text-muted-foreground">Loading…</p>
      ) : (
        <>
          <Section
            title="Plan"
            hint={isFuture ? 'What you intend to do on this day.' : 'What you set out to do. Tick tasks off as you finish them.'}
          >
            <Field label="Main goal">
              <Input
                value={day.intention}
                onChange={(e) => editDay({ intention: e.target.value })}
                placeholder="The one thing that would make this day a win"
                maxLength={500}
              />
            </Field>
            <div className="space-y-1.5">
              <span className="text-sm font-medium">
                Tasks{day.items.length > 0 && !isFuture && (
                  <span className="ml-2 font-normal text-muted-foreground">
                    {doneCount}/{day.items.length} done
                  </span>
                )}
              </span>
              <TaskList
                items={day.items}
                onChange={(items) => editDay({ items })}
                checkable={!isFuture}
              />
            </div>
          </Section>

          {!isFuture && (
            <Section
              title="Review"
              hint="End of day: compare what you intended with what you did. Be honest; only you read this."
            >
              <Field label="What actually happened">
                <Textarea
                  value={day.review}
                  onChange={(e) => editDay({ review: e.target.value })}
                  placeholder="What you did, in order. Where did the time go?"
                  rows={5}
                />
              </Field>
              <div className="grid gap-4 md:grid-cols-2">
                <Field label="Where it slipped">
                  <Textarea
                    value={day.mistakes}
                    onChange={(e) => editDay({ mistakes: e.target.value })}
                    placeholder="Mistakes, distractions, procrastination"
                    rows={4}
                  />
                </Field>
                <Field label="What I'd do differently">
                  <Textarea
                    value={day.improvements}
                    onChange={(e) => editDay({ improvements: e.target.value })}
                    placeholder="One or two concrete changes for next time"
                    rows={4}
                  />
                </Field>
              </div>
              <div className="space-y-1.5">
                <span className="text-sm font-medium">Focus today</span>
                <div className="flex items-center gap-1" role="radiogroup" aria-label="Focus from 1 to 5">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      role="radio"
                      aria-checked={day.focus === n}
                      onClick={() => editDay({ focus: day.focus === n ? null : n })}
                      className={cn(
                        'size-9 rounded-md border border-border text-sm transition-colors',
                        day.focus === n
                          ? 'border-primary bg-primary text-primary-foreground'
                          : 'hover:bg-muted',
                      )}
                    >
                      {n}
                    </button>
                  ))}
                  <span className="ml-2 text-xs text-muted-foreground">1 scattered · 5 deep work</span>
                </div>
              </div>
            </Section>
          )}

          {!isFuture && (
            <Section
              title={`Plan ${date === today ? 'tomorrow' : formatDay(tomorrow, 'short')}`}
              hint="Set up the next day while today is fresh. It's saved to that day's plan."
            >
              <Field label="Main goal">
                <Input
                  value={next.intention}
                  onChange={(e) => editNext({ intention: e.target.value })}
                  placeholder="The one thing that would make tomorrow a win"
                  maxLength={500}
                />
              </Field>
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-medium">Tasks</span>
                  {carryable.length > 0 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() =>
                        editNext({
                          items: [...next.items, ...carryable.map((i) => ({ text: i.text.trim(), done: false }))],
                        })
                      }
                    >
                      Carry over {carryable.length} unfinished
                    </Button>
                  )}
                </div>
                <TaskList items={next.items} onChange={(items) => editNext({ items })} checkable={false} />
              </div>
              <div className="flex justify-end">
                <Button type="button" onClick={saveNext} disabled={!dirty.next || saving !== null}>
                  {saving === 'next' ? 'Saving…' : 'Save next day’s plan'}
                </Button>
              </div>
            </Section>
          )}

          {!isFuture && (
            <Section
              title="Share"
              hint="Turn the day into a post draft. Edit it here, copy it out; nothing is posted for you."
            >
              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => editDay({ shareDraft: buildLinkedInDraft(draftSource) })}
                >
                  Draft for LinkedIn
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => editDay({ shareDraft: buildXDraft(draftSource) })}
                >
                  Draft for X
                </Button>
              </div>
              <Textarea
                value={day.shareDraft}
                onChange={(e) => editDay({ shareDraft: e.target.value })}
                placeholder="Pick a draft above, or write your own."
                rows={8}
              />
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span className={cn(day.shareDraft.length > X_LIMIT && 'text-amber-400')}>
                  {day.shareDraft.length} characters
                  {day.shareDraft.length > X_LIMIT && ` (over X’s ${X_LIMIT})`}
                </span>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  disabled={!day.shareDraft.trim()}
                  onClick={async () => {
                    await navigator.clipboard.writeText(day.shareDraft);
                    toast.success('Copied');
                  }}
                >
                  <Copy className="size-4" /> Copy
                </Button>
              </div>
            </Section>
          )}

          {/* Sticky save bar for the current day */}
          <div className="fixed inset-x-0 bottom-0 z-20 border-t border-border bg-card/95 backdrop-blur">
            <div className="mx-auto flex max-w-5xl items-center justify-end gap-3 px-6 py-3 md:px-8">
              <span className="text-xs text-muted-foreground">
                {dirty.day ? 'Unsaved changes · ⌘S' : 'All changes saved'}
              </span>
              <Button type="button" onClick={saveCurrent} disabled={!dirty.day || saving !== null}>
                {saving === 'day' ? 'Saving…' : 'Save day'}
              </Button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
