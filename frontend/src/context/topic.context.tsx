import { API_URL } from "@/lib/api";
import { createContext, useState } from "react";
import { useEffect } from "react";
import type { Topic } from "@/types";
import type { topicContextValue } from "@/types";

// --- Creating context ---
export const TopicContext = createContext<null | topicContextValue>(null);

// --- Context provider ---
export const TopicProvider = ({ children }: { children: React.ReactNode }) => {
  // --- Initial States ---
  const [topics, setTopics] = useState<Topic[]>([]);
  const [error, setError] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);

  // --- useEffects ---
  // Carga los topics una sola vez al montar la página.
  useEffect(() => {
    /**
    `ignore` evita actualizar el estado si el componente se desmontó antes de que llegue la respuesta
     */
    let ignore: boolean = false;
    setIsLoading(true);
    setError(false);

    const fetchTopics = async () => {
      try {
        const res = await fetch(`${API_URL}/topics`, {
          credentials: "include",
        });
        if (!res.ok) {
          throw new Error(`Error: ${res.status}`);
        }
        const data = await res.json();
        if (!ignore) {
          setError(false);
          setTopics(data);
          setIsLoading(false);
        }
      } catch (error) {
        if (!ignore) {
          console.error(error);
          setIsLoading(false);
          setError(true);
        }
      }
    };
    fetchTopics();
    return () => {
      ignore = true;
    };
  }, []);

  // --- Handlers ---
  const topicHandler = (topic: Topic) => {
    setSelectedTopic(topic);
  };

  const handleNewTopic = (data: Topic) => {
    setTopics((prev) => [data, ...prev]);
    setSelectedTopic(data);
  };

  const handleEditTopic = (data: Topic) => {
    setTopics((prev) =>
      prev.map((topic) =>
        topic._id === data._id ? { ...topic, ...data } : topic,
      ),
    );
    setSelectedTopic(data);
  };

  const handleDeleteTopic = (data: Topic) => {
    const deletedTopicIndex = topics.findIndex(
      (topic) => topic._id === data._id,
    );
    const remainingTopics = topics.filter((topic) => topic._id !== data._id);
    const nextSelectedTopic =
      deletedTopicIndex === -1
        ? null
        : (remainingTopics[deletedTopicIndex] ??
          remainingTopics[remainingTopics.length - 1] ??
          null);

    setTopics(remainingTopics);
    setSelectedTopic(nextSelectedTopic);
  };

  // --- Constructing value ---
  const topicsValue: topicContextValue = {
    topics,
    setTopics,
    error,
    setError,
    isLoading,
    setIsLoading,
    selectedTopic,
    setSelectedTopic,
    topicHandler,
    handleNewTopic,
    handleEditTopic,
    handleDeleteTopic,
  };

  return (
    <TopicContext.Provider value={topicsValue}>
      {children}
    </TopicContext.Provider>
  );
};
