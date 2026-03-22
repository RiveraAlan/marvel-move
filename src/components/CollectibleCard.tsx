import type { Collectible } from '../types';

export default function CollectibleCard({
  collectible,
}: {
  collectible: Collectible;
}) {
  return (
    <div className="bg-neutral-900 rounded-2xl p-4">
      <h3 className="text-neutral-400 text-xs font-bold uppercase tracking-wider mb-3">
        Story Collectibles
      </h3>
      <div className="flex items-start gap-3">
        <img
          src={collectible.imageUrl}
          alt={collectible.name}
          className="w-14 h-14 rounded-lg object-cover bg-neutral-800 shrink-0"
        />
        <div className="flex-1 min-w-0">
          <h4 className="text-white font-semibold text-sm mb-1">
            {collectible.name}
          </h4>
          <p className="text-neutral-400 text-xs">{collectible.description}</p>
        </div>
      </div>
    </div>
  );
}
