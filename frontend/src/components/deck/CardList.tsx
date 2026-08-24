import type { FlashCard } from "../../data/mockData";
import { CardItem } from "./CardItem";

interface CardListProps {
  cards: FlashCard[];
}

export function CardList({ cards }: CardListProps) {
  return (
    <div className="flex flex-col gap-2">
      {cards.map((card, index) => (
        <CardItem
          key={card.id}
          index={index + 1}
          question={card.question}
          answer={card.answer}
          status={card.status}
        />
      ))}
    </div>
  );
}
