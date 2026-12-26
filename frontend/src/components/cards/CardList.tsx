import type { Card } from "@/types";
import CardListItem from "./CardListItem";

const CardList = ({ cardList, deckId }: { cardList: Card[], deckId: string }) => {
  return (
    <section className="flex min-h-0 h-160 flex-1 flex-col gap-2 overflow-y-auto scrollbar-thumb-secondary">
      {cardList && cardList.map((card,index) => <CardListItem key={card._id} card={card} index={cardList.length - index} deckId={deckId}/>)}
    </section>
  );
};

export default CardList;
