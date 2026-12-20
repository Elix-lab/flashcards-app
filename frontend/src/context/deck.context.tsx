import { API_URL } from "@/lib/api";
import { createContext, useEffect, useState } from "react";
import { useTopic } from "@/hooks/topic.hook";
import type { Deck, decksContextValue } from "@/types";

// --- Creating context ---
export const DeckContext = createContext<null | decksContextValue>(null);

// --- Context provider ---
export const DeckProvider = ({ children }: { children: React.ReactNode }) => {
  // --- Initial States ---
  const { selectedTopic, setTopics } = useTopic();
  const [decks, setDecks] = useState<Deck[]>([]);

  // --- useEffects ---
  // Cada vez que cambia el topic seleccionado, cargar sus decks.
  useEffect(() => {
    let ignore = false;
    // El primer topic se selecciona automáticamente desde TopicsSidebar.
    const fetchDecks = async () => {
      try {
        const res = await fetch(
          `${API_URL}/topics/${selectedTopic?._id}/decks`,
          { credentials: "include" },
        );
        if (!res.ok) {
          throw new Error(`Error: ${res.status}`);
        }
        const data = await res.json();

        if (!ignore) {
          setDecks(data);
        }
      } catch (error) {
        if (!ignore) {
          console.error(error);
        }
      }
    };
    if (selectedTopic) {
      fetchDecks();
    }
    return () => {
      ignore = true;
    };
  }, [selectedTopic]);

  // --- Handlers ---
  // Deck recién creado: se agrega arriba y se suma 1 al decksCount de su topic.
  const handleNewDeck = (data: Deck) => {
    setDecks((prev) => [data, ...prev]);
    setTopics((prev) =>
      prev.map((topic) =>
        topic._id === data.topic
          ? { ...topic, decksCount: topic.decksCount + 1 }
          : topic,
      ),
    );
  };

  const handleEdtiDeck = (data: Deck) => {
    setDecks((prev) =>
      prev.map((deck) => (deck._id === data._id ? { ...deck, ...data } : deck)),
    );
  };

  const handleDeleteDeck = (data: Deck) => {
    setDecks((prev) => prev.filter((deck) => deck._id !== data._id));
    setTopics((prev) =>
      prev.map((topic) =>
        topic._id === data.topic
          ? { ...topic, decksCount: topic.decksCount - 1 }
          : topic,
      ),
    );
  };

  // --- Constructing value ---
  const decksValue: decksContextValue = {
    decks,
    handleNewDeck,
    handleEdtiDeck,
    handleDeleteDeck,
  };

  return (
    <DeckContext.Provider value={decksValue}>{children}</DeckContext.Provider>
  );
};
