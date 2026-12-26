/*
 * Tipos de los datos tal como los devuelve la API (JSON de Mongo).
 * Son el "contrato" entre frontend y backend: si cambia un modelo en
 * backend/src/models/, hay que actualizarlo acá también.
 */
// Un deck. `topic` es el _id del Topic al que pertenece.
// `__v` es un campo interno de Mongoose (versión del documento); no se usa.
export type Deck = {
  _id: string;
  title: string;
  description: string;
  topic: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
};

// Un topic. `decksCount` no existe en la base: lo agrega el backend
// en GET /api/topics y POST /api/topics.
export type Topic = {
  createdAt: string;
  description: string;
  title: string;
  updatedAt: string;
  _id: string;
  decksCount: number;
};

export type Card = {
  _id: string;
  front: string;
  back: string;
  deck: string;
  topic: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export type topicContextValue = {
    topics: Topic[];
    setTopics: React.Dispatch<React.SetStateAction<Topic[]>>;
    error: boolean;
    setError: React.Dispatch<React.SetStateAction<boolean>>;
    isLoading: boolean;
    setIsLoading: React.Dispatch<React.SetStateAction<boolean>>;
    selectedTopic: Topic | null;
    setSelectedTopic: React.Dispatch<React.SetStateAction<Topic | null>>;
    topicHandler: (topic: Topic) => void;
    handleNewTopic: (topic: Topic) => void;
    handleEditTopic: (topic: Topic) => void;
    handleDeleteTopic: (topic: Topic) => void;
  };

  export type decksContextValue = {
    decks: Deck[];
    handleNewDeck: (data: Deck) => void;
    handleEdtiDeck: (data: Deck) => void;
    handleDeleteDeck: (data: Deck) => void;
  }