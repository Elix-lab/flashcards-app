/*
 Main component for the Stats section
 */

import StatCard from "./StatCard";
import { useEffect, useState } from "react";
import { API_URL } from "../../lib/api";

type Stats = {
  topicsCount: number;
  decksCount: number;
  cardsCount: number;
};

const StatsRow = () => {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    let ignore = false;
    const fetchStats = async () => {
      try {
        const res = await fetch(`${API_URL}/stats`);
        if (!res.ok) {
          throw new Error(`Error: ${res.status}`);
        }
        const data = await res.json();
        if (!ignore) {
          setStats(data);
        }
      } catch (error) {
        if (!ignore) {
          console.error(error);
        }
      }
    };
    fetchStats();
    return () => {
      ignore = true;
    };
  }, []);

  return (
    <section className="flex gap-4 py-4">
      <StatCard stat={stats?.topicsCount} label={"Topics"} />
      <StatCard stat={stats?.decksCount} label={"Decks"} />
      <StatCard stat={stats?.cardsCount} label={"Cards"} />
    </section>
  );
};

export default StatsRow;
