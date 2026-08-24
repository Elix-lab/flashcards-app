export function StreakBadge() {
  return (
    <div className="flex items-center gap-3">
      <div className="text-right">
        <p className="text-xs font-medium uppercase text-secondary">
          Keep going
        </p>
        <p className="text-md font-bold text-text">7 day streak</p>
      </div>
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-bg-orange text-lg font-light">
        A
      </div>
    </div>
  );
}
