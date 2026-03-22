import { useParams, useNavigate } from 'react-router-dom';
import { useCallback, useState } from 'react';
import { getEpisodeById } from '../data/episodes';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useYouTubePlayer } from '../hooks/useYouTubePlayer';
import { useWorkoutTimer } from '../hooks/useWorkoutTimer';
import IntervalPill from '../components/IntervalPill';
import ProgressBar from '../components/ProgressBar';
import CollectibleCard from '../components/CollectibleCard';
import type { WorkoutConfig } from '../types';
import { INTERVAL_TYPES } from '../types';

function formatTimeDisplay(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

export default function WorkoutPage() {
  const { episodeId } = useParams<{ episodeId: string }>();
  const navigate = useNavigate();
  const episode = getEpisodeById(episodeId!);

  const [workouts] = useLocalStorage<Record<string, WorkoutConfig>>(
    'workoutConfigs',
    {},
  );
  const [completedEpisodes, setCompletedEpisodes] = useLocalStorage<string[]>(
    'completedEpisodes',
    [],
  );
  const [showComplete, setShowComplete] = useState(false);

  const workout = workouts[episodeId!];
  const intervals = workout?.intervals ?? [];
  const repeatCount = workout?.repeatCount ?? 1;

  const { play, pause, isReady } = useYouTubePlayer(
    'yt-player',
    episode?.youtubeVideoId ?? '',
  );

  const onComplete = useCallback(() => {
    pause();
    if (episode && !completedEpisodes.includes(episode.id)) {
      setCompletedEpisodes([...completedEpisodes, episode.id]);
    }
    setShowComplete(true);
  }, [episode, completedEpisodes, setCompletedEpisodes, pause]);

  const onPlayPause = useCallback(
    (playing: boolean) => {
      if (!isReady) return;
      if (playing) play();
      else pause();
    },
    [isReady, play, pause],
  );

  const timer = useWorkoutTimer(intervals, repeatCount, onComplete, onPlayPause);

  if (!episode || !workout || intervals.length === 0) {
    return (
      <div className="px-4 py-12 text-center">
        <p className="text-neutral-400">
          No workout configured for this episode.
        </p>
        <button
          onClick={() => navigate(-1)}
          className="text-hulk-green mt-4 inline-block"
        >
          Go Back
        </button>
      </div>
    );
  }

  if (showComplete) {
    return (
      <div className="px-4 py-8 space-y-6">
        <div className="text-center">
          <div className="text-5xl mb-4">&#127942;</div>
          <h1 className="text-2xl font-bold text-white mb-2">Workout Complete!</h1>
          <p className="text-neutral-400">
            You finished {episode.title}
          </p>
        </div>

        {episode.collectible && (
          <CollectibleCard collectible={episode.collectible} />
        )}

        <button
          onClick={() => navigate(`/series/${episode.seriesId}`)}
          className="w-full bg-hulk-green text-white font-bold py-4 rounded-2xl text-lg hover:bg-hulk-dark transition-colors"
        >
          Back to Episodes
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="relative bg-black aspect-video">
        <div id="yt-player" className="w-full h-full" />
      </div>

      <div className="px-4 py-4 space-y-4">
        <ProgressBar progress={timer.progress} />

        <div className="flex items-center justify-between text-sm text-neutral-400">
          <span>{formatTimeDisplay(timer.elapsed)}</span>
          <span>{formatTimeDisplay(timer.totalTime)}</span>
        </div>

        {timer.currentInterval && (
          <div className="bg-neutral-900 rounded-2xl p-5 text-center">
            <p className="text-neutral-500 text-xs uppercase tracking-wider mb-2">
              Current
              {repeatCount > 1 &&
                ` (Round ${timer.currentRepeat}/${repeatCount})`}
            </p>
            <div className="text-3xl mb-1">
              {INTERVAL_TYPES[timer.currentInterval.type].icon}
            </div>
            <h2 className="text-white text-xl font-bold">
              {INTERVAL_TYPES[timer.currentInterval.type].label}
            </h2>
            <div className="text-4xl font-mono font-bold text-hulk-green mt-2">
              {formatTimeDisplay(timer.timeRemaining)}
            </div>
            {timer.currentInterval.category === 'reps' && (
              <p className="text-neutral-400 text-sm mt-1">
                {timer.currentInterval.reps} reps
              </p>
            )}
          </div>
        )}

        {timer.nextInterval && (
          <div className="bg-neutral-800/50 rounded-xl p-3">
            <p className="text-neutral-500 text-xs uppercase tracking-wider mb-1">
              Up Next
            </p>
            <IntervalPill interval={timer.nextInterval} compact />
          </div>
        )}

        <div className="flex gap-3">
          <button
            onClick={timer.toggle}
            className="flex-1 bg-hulk-green text-white font-bold py-4 rounded-2xl text-lg hover:bg-hulk-dark transition-colors"
          >
            {timer.isRunning ? 'Pause' : timer.elapsed > 0 ? 'Resume' : 'Start'}
          </button>
          <button
            onClick={() => {
              timer.reset();
              pause();
            }}
            className="bg-neutral-800 text-neutral-300 font-bold px-6 py-4 rounded-2xl hover:bg-neutral-700 transition-colors"
          >
            Reset
          </button>
        </div>

        <button
          onClick={() => navigate(-1)}
          className="w-full text-neutral-500 text-sm py-2 hover:text-neutral-300 transition-colors"
        >
          Exit Workout
        </button>
      </div>
    </div>
  );
}
