/*
 * ENCABEZADO DEL DECK (arriba de la lista de cards)
 * -------------------------------------------------
 * Gemelo de TopicHeader.tsx, pero solo con editar (borrar un deck se hace desde el dashboard).
 *   - Lápiz: abre un Popover con DeckForm en modo edit y, si sale bien, llama a handler(deck)
 *     para que la página Cards actualice su estado.
 */
import { LuPencil } from "react-icons/lu";
import type { Deck } from "@/types";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import DeckForm from "@/components/deck/DeckForm";

type DeckHeaderProps = {
  deck: Deck;
  handler: (data: Deck) => void;
};

const DeckHeader = ({ deck, handler }: DeckHeaderProps) => {
  return (
    <div className="flex items-center gap-3">
      <div>
        <h2 className="text-2xl font-black">{deck.title}</h2>
        <p className="mt-1 text-sm text-text-muted">{deck.description}</p>
      </div>
      <div className="[&>button]:hover:bg-muted-card self-start">
        <Popover>
          <PopoverTrigger
            render={
              <button className="text-text-muted rounded-full p-2 cursor-pointer">
                <LuPencil size={20} />
              </button>
            }
          />
          <PopoverContent>
            <DeckForm mode="edit" selectedDeck={deck} handler={handler} />
          </PopoverContent>
        </Popover>
      </div>
    </div>
  );
};

export default DeckHeader;
