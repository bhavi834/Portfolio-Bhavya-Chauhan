'use client';
import { useState } from 'react';
import type { ContributionDay } from '../lib/github';

const format = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const describe = (day: ContributionDay) => `${day.count} ${day.count === 1 ? 'contribution' : 'contributions'} on ${format.format(new Date(day.date))}`;

export function ContributionCalendar({ days, summary }: { days: ContributionDay[]; summary: string }) {
  const [picked, setPicked] = useState<ContributionDay | null>(null);
  // The first column starts on Sunday, so later first days are padded.
  const offset = new Date(days[0].date).getUTCDay();
  return <div className="calendar">
    <div className="calendar-scroll" tabIndex={0} role="region" aria-label="Contribution calendar">
      <div className="calendar-grid" role="img" aria-label={summary} onPointerLeave={() => setPicked(null)}>
        {Array.from({ length: offset }, (_, index) => <span key={index} />)}
        {days.map(day => <span key={day.date} data-level={day.level} onPointerEnter={() => setPicked(day)} onClick={() => setPicked(day)} />)}
      </div>
    </div>
    <p className="calendar-readout">{picked ? describe(picked) : 'Point at or tap a square to see that day.'}</p>
  </div>;
}
