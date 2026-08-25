import type { Deck } from "../../data/mockData";
import { DeckHeader } from "./DeckHeader";
import { SearchBar } from "./SearchBar";
import { CardList } from "./CardList";
import { LuPlus } from "react-icons/lu";

interface DeckViewProps {
  deck: Deck;
}

export function DeckView({ deck }: DeckViewProps) {
  return (
    <div className="flex-1">
      <div className="mb-3 flex items-start justify-between">
        <div>
          <DeckHeader name={deck.name} />
          <p className="mt-1 text-sm text-text-muted">{deck.description}</p>
        </div>
        <button className="flex items-center gap-2 rounded-full bg-bg-orange px-4 py-2 text-sm font-semibold shadow-[4px_4px_0_var(--background-dark)] cursor-pointer hover:translate-y-0.5 transition hover:shadow-none">
          <LuPlus />
          NewDeck
        </button>
      </div>

      <div className="mb-4 flex items-center gap-2 h-12">
        <SearchBar />
        <button className="flex items-center gap-2 h-full rounded-full border border-dark bg-card px-4 py-2.5 text-sm font-semibold hover:bg-muted-card transition-colors cursor-pointer">
          <span className="text-lg">+</span>
          Add card
        </button>
      </div>

      <CardList cards={deck.cards} />
    </div>
  );
}
