'use client';

import { useState } from 'react';
import { Plus, X } from 'lucide-react';
import type { PlanItem } from '@/lib/journal';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface TaskListProps {
  items: PlanItem[];
  onChange: (items: PlanItem[]) => void;
  /** Show the done checkbox (hidden when planning a day that hasn't started). */
  checkable?: boolean;
  placeholder?: string;
}

export default function TaskList({
  items,
  onChange,
  checkable = true,
  placeholder = 'Add a task and press Enter',
}: TaskListProps) {
  const [draft, setDraft] = useState('');

  function add() {
    const text = draft.trim();
    if (!text) return;
    onChange([...items, { text, done: false }]);
    setDraft('');
  }

  function update(index: number, patch: Partial<PlanItem>) {
    onChange(items.map((item, i) => (i === index ? { ...item, ...patch } : item)));
  }

  return (
    <div className="space-y-2">
      {items.length > 0 && (
        <ul className="space-y-1">
          {items.map((item, i) => (
            <li key={item.id ?? `new-${i}`} className="group flex items-center gap-2">
              {checkable && (
                <input
                  type="checkbox"
                  checked={item.done}
                  onChange={(e) => update(i, { done: e.target.checked })}
                  aria-label={`Mark "${item.text}" as done`}
                  className="size-4 shrink-0 accent-primary cursor-pointer"
                />
              )}
              <Input
                value={item.text}
                onChange={(e) => update(i, { text: e.target.value })}
                className={cn(
                  'h-8 border-transparent bg-transparent px-2 shadow-none hover:border-border focus-visible:border-border',
                  item.done && 'text-muted-foreground line-through',
                )}
                aria-label="Task"
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="size-8 shrink-0 opacity-0 group-hover:opacity-100 focus-visible:opacity-100"
                onClick={() => onChange(items.filter((_, j) => j !== i))}
                aria-label={`Remove "${item.text}"`}
              >
                <X className="size-4" />
              </Button>
            </li>
          ))}
        </ul>
      )}

      <div className="flex items-center gap-2">
        <Input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              add();
            }
          }}
          placeholder={placeholder}
          className="h-8"
        />
        <Button type="button" variant="outline" size="sm" onClick={add} disabled={!draft.trim()}>
          <Plus className="size-4" /> Add
        </Button>
      </div>
    </div>
  );
}
