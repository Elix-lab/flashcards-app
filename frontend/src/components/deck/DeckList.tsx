import DeckItem from "./DeckItem";
import type { Deck } from "../../types";

type DeckListProps = {
  decks: Deck[];
  handleEdtiDeck: (data: Deck) => void;
  handleDeleteDeck: (data: Deck) => void;
};

const DeckList = ({
  decks,
  handleEdtiDeck,
  handleDeleteDeck,
}: DeckListProps) => {
  return (
    <div className="flex min-h-0  h-160 flex-1 flex-col gap-2 overflow-y-auto scrollbar-thumb-secondary">
      {decks &&
        decks.map((deck, index) => (
          <DeckItem
            key={deck._id}
            index={decks.length - index}
            deck={deck}
            handleEdtiDeck={handleEdtiDeck}
            handleDeleteDeck={handleDeleteDeck}
          />
        ))}
    </div>
  );
};

export default DeckList;
