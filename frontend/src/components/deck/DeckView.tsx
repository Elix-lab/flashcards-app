import type { Deck } from "../../data/mockData";
import { DeckHeader } from "./DeckHeader";
import { SearchBar } from "./SearchBar";
import { CardList } from "./CardList";

interface DeckViewProps {
  deck: Deck;
}

export function DeckView({ deck }: DeckViewProps) {
  return (
    <div className="flex-1">
      <div className="mb-3 flex items-start justify-between">
        <div>
          <DeckHeader name={deck.name} />
          <p className="mt-1 text-sm text-secondary">{deck.description}</p>
        </div>
        <button className="flex items-center gap-2 rounded-xl bg-orange px-4 py-2 text-sm font-semibold text-on-dark">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M14 8C14 11.3137 11.3137 14 8 14C4.68629 14 2 11.3137 2 8C2 4.68629 4.68629 2 8 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M14 2V6H10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          NewDeck
        </button>
      </div>

      <div className="mb-4 flex items-center gap-3">
        <div className="flex-1">
          <SearchBar />
        </div>
        <button className="flex items-center gap-2 rounded-xl border border-border bg-background px-4 py-2.5 text-sm font-semibold text-primary">
          <span className="text-lg leading-none">+</span>
          Add card
        </button>
      </div>

      <CardList cards={deck.cards} />
    </div>
  );
}
