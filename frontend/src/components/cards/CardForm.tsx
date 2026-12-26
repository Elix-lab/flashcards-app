/*
 * FORMULARIO DE CARD (crear y editar)
 * -----------------------------------
 * Gemelo de DeckForm.tsx, pero para cards. Se muestra dentro de un Popover más ancho (w-96)
 * y los textareas se pueden estirar hacia abajo (resize-y), porque el texto puede ser largo:
 *   - Cards (página)  → mode="create" (la card se crea dentro del deck deckId)
 *   - CardListItem    → mode="edit"   + selectedCard
 *
 * Flujo al enviar: validar con Zod → POST /api/decks/:deckId/cards (crear) o
 * PATCH /api/decks/:deckId/cards/:cardId (editar) → si sale bien, llama a
 * handler(card) para que la página Cards actualice su lista.
 */
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ImSpinner2 } from "react-icons/im";
import type { Card } from "@/types";
import { API_URL } from "@/lib/api";
import { cardSchema } from "@/validation/card.validation";

type CardFormProps = {
  mode: "create" | "edit";
  deckId: string;
  selectedCard?: Card;
  handler: (data: Card) => void;
};

type CardFormData = {
  front: string;
  back: string;
};

// Mismos límites que cardSchema (frontend y backend).
const frontMaxLength = 150;
const backMaxLength = 250;

const CardForm = ({ mode, deckId, selectedCard, handler }: CardFormProps) => {
  // Valores iniciales: vacíos al crear, o los de la card actual al editar.
  const emptyFormData: CardFormData = { front: "", back: "" };
  const [formData, setFormData] = useState<CardFormData>(
    mode === "edit" && selectedCard
      ? { front: selectedCard.front, back: selectedCard.back }
      : emptyFormData,
  );
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  // Valores derivados que se usan para deshabilitar el botón:
  //   emptyInput → algún campo está vacío
  //   hasChanges → los datos cambiaron respecto de la card original (al crear siempre es true)
  const emptyInput =
    formData.front.trim() === "" || formData.back.trim() === "";
  const hasChanges =
    formData.front !== selectedCard?.front ||
    formData.back !== selectedCard?.back;

  // Requests a la API para cada modo.
  const createFetch = (data: CardFormData) => {
    return fetch(`${API_URL}/decks/${deckId}/cards`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      credentials: "include",
    });
  };
  const editFetch = (data: CardFormData) => {
    return fetch(`${API_URL}/decks/${deckId}/cards/${selectedCard?._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      credentials: "include",
    });
  };

  // Un solo handler para los dos campos: usa el `id` del input como clave.
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const result = cardSchema.safeParse(formData);
    if (!result.success) {
      console.log(result.error);
      setIsError(true);
      return;
    }

    setIsError(false);
    setIsLoading(true);
    try {
      const res =
        mode === "create"
          ? await createFetch(result.data)
          : await editFetch(result.data);
      if (!res.ok) {
        throw new Error(`Error: ${res.status}`);
      }
      // El backend devuelve la card creada/editada; se la pasamos a la página Cards.
      const data: Card = await res.json();
      handler(data);
      if (mode === "create") {
        setFormData(emptyFormData);
      }
    } catch (error) {
      console.error(error);
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col justify-center gap-1.5 font-medium text-sm"
    >
      <span className="font-semibold uppercase text-base">
        {mode === "create" ? "Add Card" : "Edit Card"}
      </span>
      {/* Front (pregunta) */}
      <div className="flex flex-col gap-y-0.5">
        <div className="flex justify-between text-muted-foreground">
          <label
            htmlFor="front"
            className="px-1 after:content-['*'] after:ml-1 after:text-xs after:text-text-error"
          >
            Front
          </label>
          <span className="font-normal">
            {formData.front.length}/{frontMaxLength}
          </span>
        </div>
        <textarea
          name="front"
          id="front"
          rows={3}
          maxLength={frontMaxLength}
          className="resize-y max-h-48 border border-border rounded-lg bg-card px-3 py-2.5"
          value={formData.front}
          onChange={handleChange}
          required
        />
      </div>
      {/* Back (respuesta) */}
      <div className="flex flex-col gap-y-0.5">
        <div className="flex justify-between text-muted-foreground">
          <label
            htmlFor="back"
            className="px-1 after:content-['*'] after:ml-1 after:text-xs after:text-text-error"
          >
            Back
          </label>
          <span className="font-normal">
            {formData.back.length}/{backMaxLength}
          </span>
        </div>
        <textarea
          name="back"
          id="back"
          rows={6}
          maxLength={backMaxLength}
          className="resize-y max-h-80 border border-border rounded-lg px-3 py-2.5"
          value={formData.back}
          onChange={handleChange}
          required
        />
      </div>
      <Button
        type="submit"
        className="mt-2 cursor-pointer"
        disabled={isLoading || emptyInput || !hasChanges}
      >
        {isLoading ? (
          <ImSpinner2 size={20} className="animate-spin" />
        ) : (
          // Texto del botón: "Create" o "Edit".
          mode.charAt(0).toUpperCase() + mode.slice(1)
        )}
      </Button>
      {isError ? (
        <p className="mx-auto text-xs text-text-error">
          Error {mode === "create" ? "creating" : "editing"} Card. Please try
          again
        </p>
      ) : null}
    </form>
  );
};

export default CardForm;
