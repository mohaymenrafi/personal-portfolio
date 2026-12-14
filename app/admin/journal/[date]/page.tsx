import { notFound } from 'next/navigation';
import DayEditor from '@/components/admin/journal/day-editor';
import { DATE_RE } from '@/lib/journal';

interface Props {
  params: Promise<{ date: string }>;
}

export default async function JournalDayPage({ params }: Props) {
  const { date } = await params;
  if (!DATE_RE.test(date) || Number.isNaN(Date.parse(`${date}T00:00:00Z`))) notFound();

  // key: remount on day change so the editor never shows the previous day's fields
  return <DayEditor key={date} date={date} />;
}
