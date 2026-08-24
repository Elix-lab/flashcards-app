import type { Stats } from "../../data/mockData";
import { StatCard } from "./StatCard";

interface StatsRowProps {
  stats: Stats;
}

export function StatsRow({ stats }: StatsRowProps) {
  return (
    <section className="flex gap-4 py-4">
      <StatCard label="Total Cards" value={stats.totalCards} variant="orange" icon="book" />
      <StatCard label="Mastered" value={stats.mastered} variant="lavender" icon="sparkles" />
      <StatCard label="Streak" value={stats.streak} variant="dark" icon="flame" />
    </section>
  );
}
