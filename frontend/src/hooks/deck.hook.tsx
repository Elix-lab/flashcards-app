import { useContext } from "react";
import { DeckContext } from "@/context/deck.context";

export const useDeck = () => {
  const context = useContext(DeckContext);

  if (!context) {
    throw new Error(`Debes usar este hook dentro del DeckProvider`);
  }

  return context;
};
