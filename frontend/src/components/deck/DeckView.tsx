// import type { Deck } from "../../data/mockData";
// import { TopicHeader } from "./TopicHeader";
// import { SearchBar } from "./SearchBar";
// import { LuPlus } from "react-icons/lu";
import { useEffect, useState } from "react";
import { API_URL } from "../../lib/api";
import DeckList from "./DeckList";
import type { Deck } from "../../types";

// type Topic = {
//   createdAt: string;
//   description: string;
//   name: string;
//   updatedAt: string;
//   _id: string;
//   decksCount: number;
// };

type DeckViewProps = {
  selectedTopic: string | null;
};

export function DeckView({ selectedTopic }: DeckViewProps) {
  const [decks, setDecks] = useState<Deck[] | null>(null);

  useEffect(() => {
    let ignore = false;

    const fetchDecks = async () => {
      try {
        const res = await fetch(`${API_URL}/topics/${selectedTopic}/decks`);
        if (!res.ok) {
          throw new Error(`Error: ${res.status}`);
        }
        const data = await res.json();

        if (!ignore) {
          setDecks(data);
        }
      } catch (error) {
        if (!ignore) {
          console.error(error);
        }
      }
    };
    if (selectedTopic) {
      fetchDecks();
    }
    return () => {
      ignore = true;
    };
  }, [selectedTopic]);

  return decks ? (
    <div className="flex-1">
      {/* <div className="mb-3 flex items-start justify-between">
        <div>
          <TopicHeader name={deck.name} />
          <p className="mt-1 text-sm text-text-muted">{deck.description}</p>
        </div>
        <button className="flex items-center gap-2 rounded-full bg-bg-orange px-4 py-2 text-sm font-semibold shadow-[4px_4px_0_var(--border-dark)] cursor-pointer hover:translate-y-0.5 transition hover:shadow-none">
          <LuPlus />
          New Deck
        </button>
      </div>

      <div className="mb-4 flex items-center gap-2 h-12">
        <SearchBar />
        <button className="flex items-center gap-2 h-full rounded-full border border-dark bg-card px-4 py-2.5 text-sm font-semibold hover:bg-muted-card transition-colors cursor-pointer">
          Search
        </button>
      </div> */}

      <DeckList decks={decks} />
    </div>
  ) : null;
}
