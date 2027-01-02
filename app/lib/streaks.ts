/** Longest and current runs of days with at least one contribution, from counts in date order. */
export function streaks(counts: number[]) {
  let run = 0, longest = 0;
  for (const count of counts) { run = count > 0 ? run + 1 : 0; longest = Math.max(longest, run); }
  // A day that has only just started should not end the current run.
  let end = counts.length - 1;
  if (end >= 0 && counts[end] === 0) end -= 1;
  let current = 0;
  while (end >= 0 && counts[end] > 0) { current += 1; end -= 1; }
  return { current, longest };
}
