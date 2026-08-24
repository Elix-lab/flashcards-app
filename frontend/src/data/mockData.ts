export interface Topic {
  id: string;
  name: string;
  cardCount: number;
  dotColor: "red" | "purple" | "green";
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
  totalCards: number;
  mastered: number;
  streak: number;
}

export const mockTopics: Topic[] = [
  { id: "1", name: "Design basics", cardCount: 1, dotColor: "red", isSelected: true },
  { id: "2", name: "Spanish starters", cardCount: 0, dotColor: "purple", isSelected: false },
  { id: "3", name: "Product thinking", cardCount: 1, dotColor: "green", isSelected: false },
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
  totalCards: 2,
  mastered: 0,
  streak: 7,
};
