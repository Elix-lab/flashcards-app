/*
 * Lista de decks del topic seleccionado (la usa DeckView).
 * Renderiza un DeckItem por deck y les pasa los handlers de editar/borrar.
 */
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
    <div className="flex min-h-0 h-160 flex-1 flex-col gap-2 overflow-y-auto scrollbar-thumb-secondary">
      {decks &&
        decks.map((deck, index) => (
          <DeckItem
            key={deck._id}
            // Numeración invertida: los decks vienen del más nuevo al más viejo,
            // así que el más viejo queda con el 01 y el más nuevo con el número más alto.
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
