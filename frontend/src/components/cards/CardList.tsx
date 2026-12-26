/*
 * LISTA DE CARDS
 * --------------
 * Recibe las cards, la card seleccionada y los handlers desde la página Cards
 * y se los pasa a cada CardListItem.
 * La numeración va de mayor a menor porque las cards vienen ordenadas de la más nueva a la más vieja.
 */
import type { Card } from "@/types";
import CardListItem from "./CardListItem";

type CardListProps = {
  cardList: Card[];
  deckId: string;
  selectedCardId: string | null;
  handleSelectCard: (cardId: string) => void;
  handleEditCard: (card: Card) => void;
  handleDeleteCard: (card: Card) => void;
};

const CardList = ({
  cardList,
  deckId,
  selectedCardId,
  handleSelectCard,
  handleEditCard,
  handleDeleteCard,
}: CardListProps) => {
  if (cardList.length === 0) {
    return (
      <p className="mx-auto mt-6 text-sm text-text-muted">
        No cards yet. Add your first one!
      </p>
    );
  }

  return (
    <section className="flex min-h-0 h-160 flex-1 flex-col gap-2 overflow-y-auto scrollbar-thumb-secondary">
      {cardList.map((card, index) => (
        <CardListItem
          key={card._id}
          card={card}
          index={cardList.length - index}
          deckId={deckId}
          isSelected={card._id === selectedCardId}
          handleSelectCard={handleSelectCard}
          handleEditCard={handleEditCard}
          handleDeleteCard={handleDeleteCard}
        />
      ))}
    </section>
  );
};

export default CardList;
