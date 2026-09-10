import { LuPencil, LuTrash2 } from "react-icons/lu";
import type { Deck } from "../../types";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "#components/ui/popover";
import TopicAndDeckForm from "#components/TopicAndDeckForm";
import { useState } from "react";
import { ImSpinner2 } from "react-icons/im";
import { API_URL } from "#lib/api";
import { clsx } from "cn";

type DeckItemProps = {
  index: number;
  deck: Deck;
  handleEdtiDeck: (data: Deck) => void;
  handleDeleteDeck: (data: Deck) => void;
};

const DeckItem = ({
  index,
  deck,
  handleEdtiDeck,
  handleDeleteDeck,
}: DeckItemProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  const handleDelete = async () => {
    setIsLoading(true);
    setIsError(false);
    try {
      const res = await fetch(`${API_URL}/decks/${deck._id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        setIsLoading(false);
        setIsError(true);
        return;
      }
      handleDeleteDeck(deck);
      setIsError(false);
      setIsLoading(false);
    } catch (error) {
      console.error(error);
      setIsLoading(false);
      setIsError(true);
    }
  };

  return (
    <div className="flex items-center gap-4 rounded-3xl border border-border-card bg-card px-4 py-3 hover:border-border-dark transition-colors">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-bg-lavender text-xs font-bold">
        <span>{String(index + 1).padStart(2, "0")}</span>
      </div>

      <div className="flex-1">
        <p className="text-sm font-semibold">{deck.title}</p>
        <p className="text-xs text-text-muted">{deck.description}</p>
      </div>

      <div className="flex items-center gap-1 [&>button]:hover:bg-muted-card">
        <Popover>
          <PopoverTrigger
            render={
              <button className="text-text-muted rounded-full p-1 cursor-pointer" disabled={isLoading}>
                <LuPencil />
              </button>
            }
          />
          <PopoverContent>
            <TopicAndDeckForm<Deck>
              route="decks"
              entityType="Deck"
              selectedDeck={deck}
              handler={handleEdtiDeck}
              mode="edit"
            />
          </PopoverContent>
        </Popover>
        <button
          className="text-text-muted rounded-full p-1 cursor-pointer"
          onClick={handleDelete}
          disabled={isLoading}
        >
          {isLoading ? <ImSpinner2 className="animate-spin" />:<LuTrash2 />}
        </button>
      </div>
    </div>
  );
};

export default DeckItem;
