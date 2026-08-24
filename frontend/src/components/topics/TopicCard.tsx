interface TopicCardProps {
  name: string;
  cardCount: number;
  dotColor: "red" | "purple" | "green";
  isSelected: boolean;
}

const dotColorClasses = {
  red: "bg-dot-red",
  purple: "bg-dot-purple",
  green: "bg-dot-green",
};

export function TopicCard({ name, cardCount, dotColor, isSelected }: TopicCardProps) {
  return (
    <div
      className={`cursor-pointer rounded-xl border-2 px-4 py-3 transition-all ${
        isSelected ? "border-dark bg-background" : "border-transparent"
      }`}
    >
      <div className="mb-1 flex items-center gap-2">
        <span
          className={`inline-block h-2.5 w-2.5 rounded-full ${dotColorClasses[dotColor]}`}
        />
        <span className="text-sm font-semibold text-primary">{name}</span>
      </div>
      <p className="ml-[18px] text-xs text-secondary">{cardCount} cards</p>
    </div>
  );
}
