import DeckItem from "./DeckItem";
import type { Deck } from "../../types";

const DeckList = ({decks, handleEdtiDeck}: {decks: Deck[], handleEdtiDeck: (data:Deck)=> void}) => {
  return(
    <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto">
      {decks && decks.map((deck, index)=>(
        <DeckItem key={deck._id} index={index} deck={deck} handleEdtiDeck={handleEdtiDeck}/>
      ))}
    </div>
  )
};

export default DeckList;

// import type { FlashCard } from "../../data/mockData";
// import { DeckItem } from "./DeckItem";

// interface DeckListProps {
//   cards: FlashCard[];
// }

// export function DeckList({ decks }) {
//   return (
//     <div className="flex flex-col gap-2">
//       {decks.map((deck, index) => (
//         <DeckItem
//           key={deck.id}
//           index={index + 1}
//           question={deck}
//           answer={deck.answer}
//           status={deck.status}
//         />
//       ))}
//     </div>
//   );
// }
