export interface Series {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  author: string;
  imageUrl: string;
  accentColor: string;
}

export interface Episode {
  id: string;
  number: string;
  title: string;
  description: string;
  seriesId: string;
  youtubeVideoId: string;
  imageUrl: string;
  durationSeconds: number;
  collectible?: Collectible;
}

export interface Collectible {
  name: string;
  description: string;
  imageUrl: string;
}

export type IntervalType =
  | 'walking'
  | 'running'
  | 'free-form-run'
  | 'knee-lifts'
  | 'heel-lifts'
  | 'lunges'
  | 'squats';

export type IntervalCategory = 'time' | 'reps';

export interface Interval {
  id: string;
  type: IntervalType;
  category: IntervalCategory;
  duration?: number; // seconds (for time-based)
  reps?: number; // count (for rep-based)
}

export interface WorkoutConfig {
  id: string;
  episodeId: string;
  intervals: Interval[];
  repeatCount: number;
}

export const INTERVAL_TYPES: Record<
  IntervalType,
  { label: string; category: IntervalCategory; icon: string }
> = {
  walking: { label: 'Walking', category: 'time', icon: '🚶' },
  running: { label: 'Running', category: 'time', icon: '🏃' },
  'free-form-run': { label: 'Free-Form Run', category: 'time', icon: '🏃‍♂️' },
  'knee-lifts': { label: 'Knee Lifts', category: 'reps', icon: '🦵' },
  'heel-lifts': { label: 'Heel Lifts', category: 'reps', icon: '🦶' },
  lunges: { label: 'Lunges', category: 'reps', icon: '🏋️' },
  squats: { label: 'Squats', category: 'reps', icon: '🏋️‍♂️' },
};

export const REPS_MULTIPLIER_SECONDS = 3;
