/*
 * ENCABEZADO DEL TOPIC SELECCIONADO (arriba de la lista de decks)
 * ---------------------------------------------------------------
 * Muestra título y descripción del topic, más dos acciones:
 *   - Lápiz: abre un Popover con TopicForm en modo edit (→ handleEditTopic).
 *   - Tacho: DELETE /api/topics/:id y, si sale bien, avisa a Dashboard (handleDeleteTopic).
 * Ojo: en el backend, borrar un topic no borra sus decks.
 */
import { LuPencil, LuTrash2 } from "react-icons/lu";
import type { Topic } from "@/types";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import { API_URL } from "@/lib/api";
import { useState } from "react";
import { ImSpinner2 } from "react-icons/im";
import TopicForm from "@/components/topics/TopicForm";
import { useTopic } from "@/hooks/topic.hook";

// Recibimos selectedTopic como prop porque el componente padre ya se asegura de que exista y no sea null
export const TopicHeader = ({selectedTopic}: {selectedTopic: Topic}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const { handleEditTopic, handleDeleteTopic} = useTopic()

  const handleDelete = async () => {
    setIsLoading(true);
    setIsError(false);
    try {
      // Log de debug que quedó; se puede borrar.
      console.log(selectedTopic._id)
      const res = await fetch(`${API_URL}/topics/${selectedTopic._id}`, {
        method: "DELETE",
        credentials:'include'
      });
      if (!res.ok) {
        setIsLoading(false);
        setIsError(true);
        return;
      }
      handleDeleteTopic(selectedTopic);
      setIsError(false);
      setIsLoading(false);
    } catch (error) {
      console.error(error);
      setIsLoading(false);
      setIsError(true);
    }
  };

  return (
    <div className="flex items-center gap-3">
      <div>
        <h2 className="text-2xl font-black">{selectedTopic.title}</h2>
        <p className="mt-1 text-sm text-text-muted">
          {selectedTopic.description}
        </p>
      </div>
      <div className="[&>button]:hover:bg-muted-card self-start">
        <Popover>
          <PopoverTrigger
            render={
              <button
                className="text-text-muted rounded-full p-2 cursor-pointer"
                disabled={isLoading}
              >
                <LuPencil size={20} />
              </button>
            }
          />
          <PopoverContent>
            <TopicForm
              mode="edit"
              selectedTopic={selectedTopic}
              handler={handleEditTopic}
            />
          </PopoverContent>
        </Popover>
        <button
          className="text-text-muted rounded-full p-2 cursor-pointer"
          onClick={handleDelete}
          disabled={isLoading}
        >
          <LuTrash2 size={20} />
        </button>
      </div>
      {isLoading ? (
        <span className="p-2 self-start">
          <ImSpinner2 size={20} className="animate-spin" />
        </span>
      ) : null}
      {isError ? (
        <span className="p-2 self-start text-xs text-text-error">
          Error deleting this Topic
        </span>
      ) : null}
    </div>
  );
}
