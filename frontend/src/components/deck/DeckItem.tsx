/*
 * FILA DE UN DECK
 * ---------------
 * Muestra número, título y descripción de un deck, más dos acciones:
 *   - Lápiz: abre un Popover con DeckForm en modo edit.
 *   - Tacho: DELETE /api/decks/:id y, si sale bien, avisa a Dashboard (handleDeleteDeck).
 * Click en el título → navega a la página /deck (todavía en construcción).
 */
import { LuPencil, LuTrash2 } from "react-icons/lu";
import type { Deck } from "@/types";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import { useState } from "react";
import { ImSpinner2 } from "react-icons/im";
import { API_URL } from "@/lib/api";
import DeckForm from "@/components/deck/DeckForm";
import { useNavigate } from "react-router";
import { useDeck } from "@/hooks/deck.hook";

type DeckItemProps = {
  index: number;
  deck: Deck;
};

const DeckItem = ({ index, deck }: DeckItemProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const navigate = useNavigate();
  const { handleEdtiDeck, handleDeleteDeck } = useDeck();

  // Todavía no pasa el id del deck: la página /deck no sabe qué deck mostrar.
  const handleNavigation = () => {
    navigate(`/decks/${deck._id}`);
  };

  const handleDelete = async (e: React.MouseEvent<HTMLButtonElement>) => {
    // Evita que el click "suba" a elementos padres que también escuchen clicks.
    e.stopPropagation();
    setIsLoading(true);
    setIsError(false);
    try {
      const res = await fetch(`${API_URL}/decks/${deck._id}`, {
        method: "DELETE",
        credentials: "include",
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
    <div className="flex items-center gap-4 rounded-3xl border border-border-card bg-card px-4 py-3 hover:border-border-dark transition-colors ">
      {/* Numeration */}
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-bg-lavender text-xs font-bold">
        <span>{String(index).padStart(2, "0")}</span>
      </div>
      {/* Title & description */}
      <div className="flex-1">
        <p
          className="w-fit cursor-pointer text-sm font-semibold hover:underline"
          onClick={handleNavigation}
        >
          {deck.title}
        </p>
        <p className="text-xs text-text-muted">{deck.description}</p>
      </div>

      {/* Buttons: edit & delete */}
      <div className="flex items-center gap-1 [&>button]:hover:bg-muted-card">
        {/* Edit button */}
        <Popover>
          <PopoverTrigger
            render={
              <button
                onClick={(e: React.MouseEvent<HTMLButtonElement>) =>
                  e.stopPropagation()
                }
                className="text-text-muted rounded-full p-1 cursor-pointer"
                disabled={isLoading}
              >
                <LuPencil />
              </button>
            }
          />
          <PopoverContent>
            {/* Editing Form */}
            <DeckForm
              mode="edit"
              selectedDeck={deck}
              handler={handleEdtiDeck}
            />
          </PopoverContent>
        </Popover>
        {/* Deleting button */}
        <button
          className="text-text-muted rounded-full p-1 cursor-pointer"
          onClick={handleDelete}
          disabled={isLoading}
        >
          {isLoading ? <ImSpinner2 className="animate-spin" /> : <LuTrash2 />}
        </button>
        {isError ? (
          <p className="mx-auto text-xs text-text-error">Error deleting</p>
        ) : null}
      </div>
    </div>
  );
};

export default DeckItem;
