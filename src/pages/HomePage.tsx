import { Link } from 'react-router-dom';
import { series } from '../data/episodes';

export default function HomePage() {
  return (
    <div className="px-4 py-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-2">Marvel Move</h1>
        <p className="text-neutral-400">
          Walk, jog, and run in epic interactive stories with Super Heroes!
        </p>
      </div>

      <h2 className="text-lg font-bold mb-4">Start Your Fitness Adventure</h2>

      <div className="space-y-4">
        {series.map((s) => (
          <Link
            key={s.id}
            to={`/series/${s.id}`}
            className="block rounded-2xl overflow-hidden bg-neutral-900 hover:bg-neutral-800/80 transition-colors no-underline"
          >
            <div className="relative h-48">
              <img
                src={s.imageUrl}
                alt={s.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="text-white text-xl font-bold">{s.title}</h3>
                <p className="text-neutral-300 text-sm">{s.subtitle}</p>
              </div>
            </div>
            <div className="p-4">
              <p className="text-neutral-400 text-sm">{s.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
