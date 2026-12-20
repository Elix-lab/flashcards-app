/*
 * FORMULARIO DE DECK (crear y editar)
 * -----------------------------------
 * Gemelo de TopicForm.tsx, pero para decks. Se muestra dentro de un Popover:
 *   - DeckView → mode="create" + selectedTopic (el deck se crea dentro de ese topic)
 *   - DeckItem → mode="edit"   + selectedDeck
 *
 * Flujo al enviar: validar con Zod → POST /api/topics/:topicId/decks (crear) o
 * PATCH /api/decks/:deckId (editar) → si sale bien, llama a handler(deck)
 * para que el Dashboard actualice su estado.
 */
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ImSpinner2 } from "react-icons/im";
import type { Deck, Topic } from "@/types";
import { API_URL } from "@/lib/api";
import { deckSchema } from "@/validation/deck.validation";

// Props. `handler` es handleNewDeck o handleEdtiDeck de Dashboard, según el modo.
type DeckForm = {
  mode: "create" | "edit";
  selectedTopic?: Topic;
  selectedDeck?: Deck;
  handler: (data: Deck) => void;
};

type DeckFormData = {
  title: string;
  description: string;
};

const DeckForm = ({ mode, selectedTopic, selectedDeck, handler }: DeckForm) => {
  // Valores iniciales: vacíos al crear, o los del deck actual al editar.
  const initialFormData = {
    default: {
      title: "",
      description: "",
    },
    deck: {
      title: selectedDeck?.title ?? "",
      description: selectedDeck?.description ?? "",
    },
  };

  // Mismos límites que deckSchema (frontend y backend).
  const titleMaxLength: number = 25;
  const descriptionMaxLength: number = 60;
  const [formData, setFormData] = useState<{
    title: string;
    description: string;
  }>(mode === "create" ? initialFormData.default : initialFormData.deck);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  // Valores derivados que se usan para deshabilitar el botón:
  //   emptyInput → algún campo está vacío
  //   sameData   → OJO: a pesar del nombre, es true cuando los datos CAMBIARON
  //                respecto del deck original (en modo create siempre es true).
  const emptyInput =
    formData.title.trim() === "" || formData.description.trim() === "";
  const sameData =
    formData.title !== selectedDeck?.title ||
    formData.description !== selectedDeck?.description;

  // Requests a la API para cada modo.
  const createFetch = (data: DeckFormData) => {
    return fetch(`${API_URL}/topics/${selectedTopic?._id}/decks`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      credentials: 'include'
    });
  };
  const editFetch = (data: DeckFormData) => {
    return fetch(`${API_URL}/decks/${selectedDeck?._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      credentials: 'include'
    });
  };

  // Un solo handler para los dos campos: usa el `id` del input como clave.
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const result = deckSchema.safeParse({
      title: formData.title,
      description: formData.description,
    });
    if (!result.success) {
      console.log(result.error);
      setIsError(true);
      return;
    }

    try {
      setIsError(false);
      setIsLoading(true);
      const res =
        mode === "create"
          ? await createFetch(result.data)
          : await editFetch(result.data);
      if (!res.ok) {
        setIsLoading(false);
        setIsError(true);
        throw new Error(`Error: ${res.status}`);
      }
      // El backend devuelve el deck creado/editado; se lo pasamos al Dashboard.
      const data: Deck = await res.json();
      handler(data);
      setIsError(false);
      setIsLoading(false);
      if (mode === "create") {
        setFormData(initialFormData.default);
      }
    } catch (error) {
      console.error(error);
      setIsLoading(false);
      setIsError(true);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col justify-center gap-1.5 font-medium text-sm"
    >
      <span className="font-semibold uppercase text-base">
        {mode === "create" ? "Add Deck" : "Edit Deck"}
      </span>
      {/* Topic Title */}
      <div className="flex flex-col gap-y-0.5">
        <div className="flex justify-between text-muted-foreground">
          <label
            htmlFor="title"
            className="px-1 after:content-['*'] after:ml-1 after:text-xs after:text-text-error"
          >
            Title
          </label>
          <span className="font-normal">
            {formData.title.length}/{titleMaxLength}
          </span>
        </div>
        <input
          type="text"
          name="title"
          id="title"
          maxLength={titleMaxLength}
          className="border border-border rounded-lg bg-card px-3 py-2.5 h-10"
          value={formData.title}
          onChange={handleChange}
          required
        />
      </div>
      {/* Topic Description */}
      <div className="flex flex-col gap-y-0.5">
        <div className="flex justify-between text-muted-foreground">
          <label
            htmlFor="description"
            className="px-1 after:content-['*'] after:ml-1 after:text-xs after:text-text-error"
          >
            Description
          </label>
          <span className="font-normal">
            {formData.description.length}/{descriptionMaxLength}
          </span>
        </div>
        <textarea
          name="description"
          id="description"
          rows={3}
          maxLength={descriptionMaxLength}
          className="resize-none border border-border rounded-lg px-3 py-2.5"
          value={formData.description}
          onChange={handleChange}
          required
        />
      </div>
      {/* Create Topic button */}
      <Button
        type="submit"
        className="mt-2 cursor-pointer"
        disabled={isLoading || emptyInput || !sameData}
      >
        {isLoading ? (
          <span className="text-2xl font-bold animate-pulse">
            <ImSpinner2 size={36} className="animate-spin" />
          </span>
        ) : (
          // Texto del botón: "Create" o "Edit".
          mode.charAt(0).toUpperCase() + mode.slice(1)
        )}
      </Button>
      {isError ? (
        <p className="mx-auto text-xs text-text-error">
          Error {mode === "create" ? "creating" : "editing"} Deck. Please try
          again
        </p>
      ) : null}
    </form>
  );
};

export default DeckForm;
