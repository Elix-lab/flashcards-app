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
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    let ignore = false;
    setError(false);
    setIsLoading(true);
    const fetchStats = async () => {
      try {
        const res = await fetch(`${API_URL}/stats`,{credentials:'include'});
        if (!res.ok) {
          throw new Error(`Error: ${res.status}`);
        }
        const data = await res.json();
        if (!ignore) {
          setStats(data);
          setIsLoading(false);
        }
      } catch (error) {
        if (!ignore) {
          setIsLoading(false);
          setError(true);
          console.error(error);
        }
      }
    };
    fetchStats();
    return () => {
      ignore = true;
    };
  }, []);

  const cardTypes: Array<{
    label: 'Topics'|'Decks'|'Cards';
    stat: number | undefined
  }> = [
    { label: "Topics", stat: stats?.topicsCount },
    { label: "Decks", stat: stats?.decksCount },
    { label: "Cards", stat: stats?.cardsCount },
  ];

  return (
    <section className="flex flex-col sm:flex-row gap-3 py-4">
      {cardTypes.map((type)=>(
        <StatCard key={type.label} stat={type.stat} label={type.label} isLoading={isLoading} isError={error}/>
      ))}
    </section>
  );
};

export default StatsRow;
