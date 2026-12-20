/*
 Main component for the Stats section
 */

import StatCard from "@/components/stats/StatCard";
import { useEffect, useState } from "react";
import { API_URL } from "@/lib/api";

// Lo que devuelve GET /api/stats (backend/src/controllers/stats.controller.ts).
type Stats = {
  topicsCount: number;
  decksCount: number;
  cardsCount: number;
};

const StatsRow = () => {
  const [stats, setStats] = useState<Stats | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState(false);

  // Pide los totales una sola vez al montar. Mismo patrón con `ignore` que en Dashboard.
  // OJO: no se vuelve a pedir cuando se crea o borra un topic/deck,
  // así que los números quedan desactualizados hasta recargar la página.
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

  // Una entrada por tarjeta; se renderizan con un map.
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
