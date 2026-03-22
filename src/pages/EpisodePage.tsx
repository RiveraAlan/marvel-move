import { useParams, Link, useNavigate } from 'react-router-dom';
import { getEpisodeById } from '../data/episodes';
import { useLocalStorage } from '../hooks/useLocalStorage';
import IntervalBuilder from '../components/IntervalBuilder';
import CollectibleCard from '../components/CollectibleCard';
import type { Interval, WorkoutConfig } from '../types';

function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  return `${mins} min`;
}

export default function EpisodePage() {
  const { seriesId, episodeId } = useParams<{
    seriesId: string;
    episodeId: string;
  }>();
  const navigate = useNavigate();
  const episode = getEpisodeById(episodeId!);

  const [workouts, setWorkouts] = useLocalStorage<Record<string, WorkoutConfig>>(
    'workoutConfigs',
    {},
  );
  const [completedEpisodes] = useLocalStorage<string[]>('completedEpisodes', []);

  if (!episode) {
    return (
      <div className="px-4 py-12 text-center">
        <p className="text-neutral-400">Episode not found.</p>
        <Link to={`/series/${seriesId}`} className="text-hulk-green mt-4 inline-block">
          Back to Series
        </Link>
      </div>
    );
  }

  const workout = workouts[episode.id] ?? {
    id: episode.id,
    episodeId: episode.id,
    intervals: [],
    repeatCount: 1,
  };

  const isCompleted = completedEpisodes.includes(episode.id);

  const epId = episode.id;

  function updateIntervals(intervals: Interval[]) {
    setWorkouts({
      ...workouts,
      [epId]: { ...workout, intervals },
    });
  }

  function updateRepeatCount(count: number) {
    setWorkouts({
      ...workouts,
      [epId]: { ...workout, repeatCount: count },
    });
  }

  function startWorkout() {
    navigate(`/workout/${epId}`);
  }

  return (
    <div>
      <div className="relative h-56">
        <img
          src={episode.imageUrl}
          alt={episode.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/30 to-transparent" />
        <Link
          to={`/series/${seriesId}`}
          className="absolute top-4 left-4 bg-black/50 text-white text-sm px-3 py-1.5 rounded-full backdrop-blur no-underline hover:bg-black/70 transition-colors"
        >
          &#8592; Back
        </Link>
        <div className="absolute bottom-4 left-4 right-4 text-center">
          <h1 className="text-2xl font-bold text-white">{episode.title}</h1>
          <p className="text-neutral-300 text-xs mt-1">
            Episode {episode.number}
          </p>
        </div>
      </div>

      <div className="px-4 py-4 space-y-4">
        <p className="text-neutral-300 text-sm leading-relaxed">
          {episode.description}
        </p>

        <div className="flex items-center gap-4 text-sm">
          <span className="text-neutral-400">
            {formatDuration(episode.durationSeconds)}
          </span>
          {isCompleted && (
            <span className="text-hulk-green font-medium">Completed</span>
          )}
        </div>

        <IntervalBuilder
          intervals={workout.intervals}
          repeatCount={workout.repeatCount}
          onIntervalsChange={updateIntervals}
          onRepeatCountChange={updateRepeatCount}
        />

        {workout.intervals.length > 0 && (
          <button
            onClick={startWorkout}
            className="w-full bg-hulk-green text-white font-bold py-4 rounded-2xl text-lg hover:bg-hulk-dark transition-colors"
          >
            Start Workout
          </button>
        )}

        {isCompleted && episode.collectible && (
          <CollectibleCard collectible={episode.collectible} />
        )}
      </div>
    </div>
  );
}
