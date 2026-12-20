/*
 * DATOS DE PRUEBA (NO SE USAN)
 * ----------------------------
 * Restos del diseño inicial, de antes de tener backend. Ningún archivo los importa;
 * los tipos reales están en src/types/index.ts. Se puede borrar.
 * (FlashCard con `status` puede servir de idea para la futura página de estudio.)
 */
export interface Topic {
  id: string;
  name: string;
  cardCount: number;
  isSelected: boolean;
}

export interface FlashCard {
  id: string;
  question: string;
  answer: string;
  status: "new" | "learning" | "mastered";
}

export interface Deck {
  id: string;
  name: string;
  description: string;
  cards: FlashCard[];
}

export interface Stats {
  topics: number;
  decks: number;
  cards: number;
}

export const mockTopics: Topic[] = [
  { id: "1", name: "Design basics", cardCount: 1, isSelected: true },
  { id: "2", name: "Spanish starters", cardCount: 0, isSelected: false },
  { id: "3", name: "Product thinking", cardCount: 1, isSelected: false },
];

export const mockDeck: Deck = {
  id: "1",
  name: "Design basics",
  description: "The building blocks of thoughtful interfaces.",
  cards: [
    {
      id: "1",
      question: "What does UX stand for?",
      answer: "User experience.",
      status: "new",
    },
  ],
};

export const mockStats: Stats = {
  topics: 3,
  decks: 6,
  cards: 25,
};
