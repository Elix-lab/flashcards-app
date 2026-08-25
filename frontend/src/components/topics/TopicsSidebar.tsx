import type { Topic } from "../../data/mockData";
import { TopicCard } from "./TopicCard";

interface TopicsSidebarProps {
  topics: Topic[];
}

export function TopicsSidebar({ topics }: TopicsSidebarProps) {
  return (
    <aside className="w-64 shrink-0">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg font-semibold">Latest Topics</h2>
        <button className="flex h-7 w-7 items-center justify-center rounded-full border border-border text-lg font-semibold text-secondary cursor-pointer hover:bg-muted-card transition-colors">
          +
        </button>
      </div>
      <div className="flex flex-col gap-y-2.5">
        {topics.map((topic) => (
          <TopicCard
            key={topic.id}
            name={topic.name}
            cardCount={topic.cardCount}
            isSelected={topic.isSelected}
          />
        ))}
      </div>
    </aside>
  );
}
