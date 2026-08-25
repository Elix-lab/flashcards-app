interface TopicCardProps {
  name: string;
  cardCount: number;
  isSelected: boolean;
}

export function TopicCard({ name, cardCount, isSelected }: TopicCardProps) {
  return (
    <div
      className={`cursor-pointer rounded-3xl border px-4 py-3 transition-all hover:-translate-y-0.5 ${
        isSelected ? "border-border-dark bg-card shadow-[3px_3px_0_var(--border-dark)]" : "border-border bg-muted-card"
      }`}
    >
      <div className="mb-1 flex items-center gap-2">
        <span
          className={`inline-block h-2.5 w-2.5 rounded-full ${isSelected ? 'bg-bg-orange': 'bg-bg-orange/50'}`}
        />
        <span className="text-sm font-semibold text-primary">{name}</span>
      </div>
      <p className="text-xs text-text-muted">{cardCount} cards</p>
    </div>
  );
}
