import type { Interval } from '../types';
import { INTERVAL_TYPES } from '../types';

function formatTime(seconds: number): string {
  if (seconds >= 60) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return secs > 0 ? `${mins} min ${secs}s` : `${mins} min`;
  }
  return `${seconds} sec`;
}

export default function IntervalPill({
  interval,
  onRemove,
  compact,
}: {
  interval: Interval;
  onRemove?: () => void;
  compact?: boolean;
}) {
  const info = INTERVAL_TYPES[interval.type];
  const isTime = interval.category === 'time';
  const bgColor = isTime ? 'bg-interval-time' : 'bg-interval-reps';

  const valueLabel = isTime
    ? formatTime(interval.duration ?? 0)
    : `${interval.reps} reps`;

  return (
    <div
      className={`flex items-center gap-2 rounded-lg ${compact ? 'py-1' : 'py-2 px-1'}`}
    >
      <span
        className={`${bgColor} text-white text-xs font-bold px-3 py-1.5 rounded-lg whitespace-nowrap`}
      >
        {valueLabel}
      </span>
      <span className="text-sm">{info.icon}</span>
      <span className="text-white text-sm font-medium">{info.label}</span>
      {onRemove && (
        <button
          onClick={onRemove}
          className="ml-auto text-neutral-500 hover:text-red-400 text-sm"
        >
          &#10005;
        </button>
      )}
    </div>
  );
}

export function RepeatBadge({ count }: { count: number }) {
  if (count <= 1) return null;
  return (
    <div className="flex items-center gap-2 py-2">
      <span className="bg-interval-repeat text-white text-xs font-bold px-3 py-1.5 rounded-lg">
        &#x21BB;
      </span>
      <span className="text-white text-sm font-medium uppercase tracking-wide">
        Repeat {count} times
      </span>
    </div>
  );
}
