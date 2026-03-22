import { useState } from 'react';
import type { Interval, IntervalType } from '../types';
import { INTERVAL_TYPES } from '../types';
import IntervalPill, { RepeatBadge } from './IntervalPill';

export default function IntervalBuilder({
  intervals,
  repeatCount,
  onIntervalsChange,
  onRepeatCountChange,
}: {
  intervals: Interval[];
  repeatCount: number;
  onIntervalsChange: (intervals: Interval[]) => void;
  onRepeatCountChange: (count: number) => void;
}) {
  const [showAdd, setShowAdd] = useState(false);
  const [selectedType, setSelectedType] = useState<IntervalType>('walking');
  const [timeMinutes, setTimeMinutes] = useState(10);
  const [timeSeconds, setTimeSeconds] = useState(0);
  const [reps, setReps] = useState(10);

  const info = INTERVAL_TYPES[selectedType];

  function addInterval() {
    const interval: Interval = {
      id: crypto.randomUUID(),
      type: selectedType,
      category: info.category,
      ...(info.category === 'time'
        ? { duration: timeMinutes * 60 + timeSeconds }
        : { reps }),
    };
    onIntervalsChange([...intervals, interval]);
    setShowAdd(false);
  }

  function removeInterval(id: string) {
    onIntervalsChange(intervals.filter((i) => i.id !== id));
  }

  return (
    <div className="bg-neutral-900 rounded-2xl p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-white font-bold text-base">Workout Intervals</h3>
        <button
          onClick={() => setShowAdd(!showAdd)}
          className="bg-hulk-green text-white text-sm font-bold px-3 py-1.5 rounded-lg hover:bg-hulk-dark transition-colors"
        >
          + Add
        </button>
      </div>

      {showAdd && (
        <div className="bg-neutral-800 rounded-xl p-4 mb-4 space-y-3">
          <div className="grid grid-cols-2 gap-2">
            {(Object.keys(INTERVAL_TYPES) as IntervalType[]).map((type) => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`text-left text-sm px-3 py-2 rounded-lg transition-colors ${
                  selectedType === type
                    ? 'bg-hulk-green text-white'
                    : 'bg-neutral-700 text-neutral-300 hover:bg-neutral-600'
                }`}
              >
                {INTERVAL_TYPES[type].icon} {INTERVAL_TYPES[type].label}
              </button>
            ))}
          </div>

          {info.category === 'time' ? (
            <div className="flex items-center gap-3">
              <label className="text-neutral-400 text-sm">Duration:</label>
              <input
                type="number"
                min={0}
                max={60}
                value={timeMinutes}
                onChange={(e) => setTimeMinutes(Number(e.target.value))}
                className="w-16 bg-neutral-700 text-white text-center rounded-lg px-2 py-1.5 text-sm"
              />
              <span className="text-neutral-400 text-sm">min</span>
              <input
                type="number"
                min={0}
                max={59}
                value={timeSeconds}
                onChange={(e) => setTimeSeconds(Number(e.target.value))}
                className="w-16 bg-neutral-700 text-white text-center rounded-lg px-2 py-1.5 text-sm"
              />
              <span className="text-neutral-400 text-sm">sec</span>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <label className="text-neutral-400 text-sm">Reps:</label>
              <input
                type="number"
                min={1}
                max={100}
                value={reps}
                onChange={(e) => setReps(Number(e.target.value))}
                className="w-20 bg-neutral-700 text-white text-center rounded-lg px-2 py-1.5 text-sm"
              />
              <span className="text-neutral-500 text-xs">
                (~{reps * 3}s)
              </span>
            </div>
          )}

          <button
            onClick={addInterval}
            className="w-full bg-hulk-green text-white font-bold py-2 rounded-lg hover:bg-hulk-dark transition-colors text-sm"
          >
            Add {info.label}
          </button>
        </div>
      )}

      {intervals.length > 0 && (
        <div className="space-y-1">
          <RepeatBadge count={repeatCount} />
          {intervals.map((interval) => (
            <IntervalPill
              key={interval.id}
              interval={interval}
              onRemove={() => removeInterval(interval.id)}
            />
          ))}
        </div>
      )}

      {intervals.length > 0 && (
        <div className="flex items-center gap-3 mt-4 pt-3 border-t border-neutral-800">
          <label className="text-neutral-400 text-sm">Repeat:</label>
          <input
            type="number"
            min={1}
            max={20}
            value={repeatCount}
            onChange={(e) => onRepeatCountChange(Number(e.target.value))}
            className="w-16 bg-neutral-700 text-white text-center rounded-lg px-2 py-1.5 text-sm"
          />
          <span className="text-neutral-400 text-sm">times</span>
        </div>
      )}

      {intervals.length === 0 && !showAdd && (
        <p className="text-neutral-500 text-sm text-center py-4">
          No intervals yet. Add some to build your workout!
        </p>
      )}
    </div>
  );
}
