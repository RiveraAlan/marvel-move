import { Link } from 'react-router-dom';
import type { Episode } from '../types';

function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  return `${mins} min`;
}

export default function EpisodeCard({
  episode,
  seriesId,
}: {
  episode: Episode;
  seriesId: string;
}) {
  const completed = JSON.parse(
    localStorage.getItem('completedEpisodes') || '[]',
  ).includes(episode.id);

  return (
    <Link
      to={`/series/${seriesId}/episode/${episode.id}`}
      className="flex gap-3 p-3 rounded-xl hover:bg-neutral-800/50 transition-colors no-underline"
    >
      <div className="relative shrink-0">
        <img
          src={episode.imageUrl}
          alt={episode.title}
          className="w-20 h-20 rounded-lg object-cover bg-neutral-800"
          loading="lazy"
        />
        <span className="absolute top-1 left-1 bg-hulk-green text-white text-xs font-bold px-1.5 py-0.5 rounded">
          {episode.number}
        </span>
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="text-white font-semibold text-sm mb-1 flex items-center gap-2">
          {episode.title}
          {completed && <span className="text-hulk-green text-xs">&#10003;</span>}
        </h3>
        <p className="text-neutral-400 text-xs line-clamp-2">{episode.description}</p>
        <span className="text-neutral-500 text-xs mt-1 inline-block">
          {formatDuration(episode.durationSeconds)}
        </span>
      </div>
    </Link>
  );
}
