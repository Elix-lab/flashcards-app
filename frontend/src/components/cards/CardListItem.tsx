/*
 * FILA DE UNA CARD
 * ----------------
 * Gemelo de DeckItem.tsx. Muestra número, front (pregunta) y back (respuesta) recortados
 * (el texto completo se ve en CardPreview). Click en la fila → la selecciona.
 * Dos acciones:
 *   - Lápiz: abre un Popover con CardForm en modo edit (→ handleEditCard).
 *   - Tacho: DELETE /api/decks/:deckId/cards/:cardId y, si sale bien, avisa a la página Cards
 *     (handleDeleteCard) para sacarla de la lista.
 */
import type { Card } from "@/types";
import { PopoverTrigger, Popover, PopoverContent } from "../ui/popover";
import { useState } from "react";
import { LuPencil, LuTrash2 } from "react-icons/lu";
import { ImSpinner2 } from "react-icons/im";
import { API_URL } from "@/lib/api";
import CardForm from "./CardForm";

type CardListItemProps = {
  card: Card;
  index: number;
  deckId: string;
  isSelected: boolean;
  handleSelectCard: (cardId: string) => void;
  handleEditCard: (card: Card) => void;
  handleDeleteCard: (card: Card) => void;
};

const CardListItem = ({
  card,
  index,
  deckId,
  isSelected,
  handleSelectCard,
  handleEditCard,
  handleDeleteCard,
}: CardListItemProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  const handleDelete = async (e: React.MouseEvent<HTMLButtonElement>) => {
    // Evita que el click "suba" a la fila y la seleccione.
    e.stopPropagation();
    setIsLoading(true);
    setIsError(false);
    try {
      const res = await fetch(`${API_URL}/decks/${deckId}/cards/${card._id}`, {
        method: "DELETE",
        credentials: "include",
      });
      if (!res.ok) {
        throw new Error(`Error: ${res.status}`);
      }
      // Al sacarla de la lista este componente se desmonta, así que no hace falta
      // apagar el loading.
      handleDeleteCard(card);
    } catch (error) {
      console.error(error);
      setIsLoading(false);
      setIsError(true);
    }
  };

  return (
    <div
      onClick={() => handleSelectCard(card._id)}
      className={`flex cursor-pointer items-center gap-4 rounded-3xl border bg-card px-4 py-3 hover:border-border-dark transition-colors ${
        isSelected ? "border-border-dark" : "border-border-card"
      }`}
    >
      {/* Numeration */}
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-bg-lavender text-xs font-bold">
        <span>{String(index).padStart(2, "0")}</span>
      </div>
      {/* Front & back (recortados a 1 línea; min-w-0 hace que line-clamp funcione dentro del flex) */}
      <div className="min-w-0 flex-1">
        <p className="line-clamp-1 text-sm font-semibold">{card.front}</p>
        <p className="line-clamp-1 text-xs text-text-muted">{card.back}</p>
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
          <PopoverContent className="w-96">
            <CardForm
              mode="edit"
              deckId={deckId}
              selectedCard={card}
              handler={handleEditCard}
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

export default CardListItem;
