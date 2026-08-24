import type { Stats } from "../../data/mockData";
import { StatCard } from "./StatCard";

interface StatsRowProps {
  stats: Stats;
}

export function StatsRow({ stats }: StatsRowProps) {
  return (
    <section className="flex gap-4 py-4">
      <StatCard label="Topics" value={stats.topics} variant="orange" icon="book" />
      <StatCard label="Decks" value={stats.decks} variant="lavender" icon="sparkles" />
      <StatCard label="Cards" value={stats.cards} variant="dark" icon="flame" />
    </section>
  );
}
