export default function ProgressBar({ progress }: { progress: number }) {
  return (
    <div className="w-full h-1.5 bg-neutral-800 rounded-full overflow-hidden">
      <div
        className="h-full bg-hulk-green rounded-full transition-all duration-1000 ease-linear"
        style={{ width: `${Math.min(progress * 100, 100)}%` }}
      />
    </div>
  );
}
