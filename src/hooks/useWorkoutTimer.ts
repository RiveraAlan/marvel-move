import { useState, useEffect, useCallback, useRef } from 'react';
import type { Interval } from '../types';
import { REPS_MULTIPLIER_SECONDS } from '../types';

export function getIntervalDuration(interval: Interval): number {
  if (interval.category === 'time') {
    return interval.duration ?? 0;
  }
  return (interval.reps ?? 0) * REPS_MULTIPLIER_SECONDS;
}

interface WorkoutTimerState {
  currentIndex: number;
  timeRemaining: number;
  isRunning: boolean;
  isComplete: boolean;
  currentRepeat: number;
}

export function useWorkoutTimer(
  intervals: Interval[],
  repeatCount: number,
  onComplete: () => void,
  onPlayPause?: (playing: boolean) => void,
) {
  const [state, setState] = useState<WorkoutTimerState>({
    currentIndex: 0,
    timeRemaining: intervals.length > 0 ? getIntervalDuration(intervals[0]) : 0,
    isRunning: false,
    isComplete: false,
    currentRepeat: 1,
  });

  const timerRef = useRef<number | null>(null);

  const expandedIntervals = (() => {
    const result: Interval[] = [];
    for (let r = 0; r < repeatCount; r++) {
      result.push(...intervals);
    }
    return result;
  })();

  const totalIntervals = expandedIntervals.length;

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const start = useCallback(() => {
    if (totalIntervals === 0) return;
    setState((prev) => ({ ...prev, isRunning: true }));
    onPlayPause?.(true);
  }, [totalIntervals, onPlayPause]);

  const pause = useCallback(() => {
    setState((prev) => ({ ...prev, isRunning: false }));
    onPlayPause?.(false);
  }, [onPlayPause]);

  const toggle = useCallback(() => {
    setState((prev) => {
      const next = !prev.isRunning;
      onPlayPause?.(next);
      return { ...prev, isRunning: next };
    });
  }, [onPlayPause]);

  const reset = useCallback(() => {
    clearTimer();
    setState({
      currentIndex: 0,
      timeRemaining: intervals.length > 0 ? getIntervalDuration(intervals[0]) : 0,
      isRunning: false,
      isComplete: false,
      currentRepeat: 1,
    });
  }, [intervals, clearTimer]);

  useEffect(() => {
    if (!state.isRunning || state.isComplete) {
      clearTimer();
      return;
    }

    timerRef.current = window.setInterval(() => {
      setState((prev) => {
        if (prev.timeRemaining <= 1) {
          const nextIndex = prev.currentIndex + 1;
          if (nextIndex >= totalIntervals) {
            onComplete();
            return { ...prev, timeRemaining: 0, isRunning: false, isComplete: true };
          }
          const nextInterval = expandedIntervals[nextIndex];
          const nextRepeat = Math.floor(nextIndex / intervals.length) + 1;
          return {
            ...prev,
            currentIndex: nextIndex,
            timeRemaining: getIntervalDuration(nextInterval),
            currentRepeat: nextRepeat,
          };
        }
        return { ...prev, timeRemaining: prev.timeRemaining - 1 };
      });
    }, 1000);

    return clearTimer;
  }, [state.isRunning, state.isComplete, totalIntervals, expandedIntervals, intervals.length, clearTimer, onComplete]);

  const currentInterval = totalIntervals > 0 ? expandedIntervals[state.currentIndex] : null;
  const nextInterval =
    state.currentIndex + 1 < totalIntervals
      ? expandedIntervals[state.currentIndex + 1]
      : null;

  const totalTime = expandedIntervals.reduce((sum, i) => sum + getIntervalDuration(i), 0);
  const elapsedBeforeCurrent = expandedIntervals
    .slice(0, state.currentIndex)
    .reduce((sum, i) => sum + getIntervalDuration(i), 0);
  const currentDuration = currentInterval ? getIntervalDuration(currentInterval) : 0;
  const elapsed = elapsedBeforeCurrent + (currentDuration - state.timeRemaining);
  const progress = totalTime > 0 ? elapsed / totalTime : 0;

  return {
    ...state,
    currentInterval,
    nextInterval,
    progress,
    totalTime,
    elapsed,
    start,
    pause,
    toggle,
    reset,
  };
}
