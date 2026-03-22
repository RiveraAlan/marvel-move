import { useParams, Link } from 'react-router-dom';
import { getSeriesById, getEpisodesBySeriesId } from '../data/episodes';
import EpisodeCard from '../components/EpisodeCard';

export default function SeriesPage() {
  const { seriesId } = useParams<{ seriesId: string }>();
  const seriesData = getSeriesById(seriesId!);
  const episodes = getEpisodesBySeriesId(seriesId!);

  if (!seriesData) {
    return (
      <div className="px-4 py-12 text-center">
        <p className="text-neutral-400">Series not found.</p>
        <Link to="/" className="text-hulk-green mt-4 inline-block">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="relative h-64">
        <img
          src={seriesData.imageUrl}
          alt={seriesData.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-transparent" />
        <div className="absolute bottom-6 left-4 right-4">
          <h1 className="text-3xl font-bold text-white">{seriesData.title}</h1>
          <p className="text-neutral-300 text-sm mt-2 leading-relaxed">
            {seriesData.description}
          </p>
        </div>
      </div>

      <div className="px-4 py-4">
        <div className="flex items-center justify-between mb-2">
          <div>
            <h2 className="text-lg font-bold text-white">{seriesData.subtitle}</h2>
            <p className="text-neutral-500 text-xs">
              Written by {seriesData.author}
            </p>
          </div>
          <span className="text-neutral-400 text-sm">{episodes.length} eps</span>
        </div>

        <div className="mt-2 space-y-1">
          {episodes.map((ep) => (
            <EpisodeCard key={ep.id} episode={ep} seriesId={seriesId!} />
          ))}
        </div>
      </div>
    </div>
  );
}
