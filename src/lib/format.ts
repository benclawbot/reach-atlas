export function formatDuration(hours: number): string {
  if (!Number.isFinite(hours)) return "N/A";
  if (hours < 1) return `${Math.round(hours * 60)} min`;

  const wholeHours = Math.floor(hours);
  const minutes = Math.round((hours - wholeHours) * 60);
  if (minutes === 60) return `${wholeHours + 1}h`;
  if (minutes === 0) return `${wholeHours}h`;
  return `${wholeHours}h ${minutes}m`;
}
