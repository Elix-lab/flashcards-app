export type Deck = {
  _id: string;
  title: string;
  description: string;
  topic: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
};

export type Topic = {
  createdAt: string;
  description: string;
  title: string;
  updatedAt: string;
  _id: string;
  decksCount: number;
};