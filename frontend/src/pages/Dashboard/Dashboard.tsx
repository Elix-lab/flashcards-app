import TopicsSidebar from "../../components/topics/TopicsSidebar";
import { HeroSection } from "../../components/hero/HeroSection";
import DeckView from "../../components/deck/DeckView";
import { Navbar } from "../../components/navbar/Navbar";
import StatsRow from "../../components/stats/StatsRow";
import { useState, useEffect } from "react";
import type { Topic } from "../../types";
import { API_URL } from "../../lib/api";
import { LuPlus } from "react-icons/lu";
import { ImSpinner2 } from "react-icons/im";
import type { Deck } from "../../types";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "#components/ui/popover";
import TopicForm from "#components/topics/TopicForm";

const Dashboard = () => {
  const [topics, setTopics] = useState<Topic[]>([]);
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [error, setError] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [decks, setDecks] = useState<Deck[]>([]);

  useEffect(() => {
    let ignore = false;
    setIsLoading(true);
    setError(false);
    const fetchTopics = async () => {
      try {
        const res = await fetch(`${API_URL}/topics`, {
          credentials: "include"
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

  useEffect(() => {
    let ignore = false;

    const fetchDecks = async () => {
      try {
        const res = await fetch(
          `${API_URL}/topics/${selectedTopic?._id}/decks`, {credentials:"include"}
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

  const topicHandler = (topic: Topic) => {
    setSelectedTopic(topic);
  };

  const handleNewTopic = (data: Topic) => {
    setTopics((prev) => [data, ...prev]);
    setSelectedTopic(data);
  };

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

  const handleEditTopic = (data: Topic) => {
    setTopics((prev) =>
      prev.map((topic) =>
        topic._id === data._id ? { ...topic, ...data } : topic,
      ),
    );
    setSelectedTopic(data);
  };

  const handleEdtiDeck = (data: Deck) => {
    setDecks((prev) =>
      prev.map((deck) => (deck._id === data._id ? { ...deck, ...data } : deck)),
    );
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
    setDecks([]);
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

  if (isLoading) {
    return (
      <div className="max-w-6xl mx-auto">
        <Navbar />
        <HeroSection />
        <StatsRow />
        <section className="flex justify-center gap-8 py-6">
          <span className="text-2xl font-bold animate-pulse">
            <ImSpinner2 size={36} className="animate-spin" />
          </span>
        </section>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-6xl mx-auto">
        <Navbar />
        <HeroSection />
        <StatsRow />
        <section className="flex justify-center gap-8 py-6">
          <span className="text-text-error">
            An Error has occurred while loading the topics. (Please try
            refreshing the page.)
          </span>
        </section>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <Navbar />
      <HeroSection />
      <StatsRow />
      <section className="flex flex-col md:flex-row justify-center gap-4 py-6 min-h-0 max-h-180">
        {topics?.length === 0 ? (
          <div className="flex flex-col items-center gap-3">
            <h2 className="text-4xl font-bold">Add a new topic</h2>
            <Popover>
              <PopoverTrigger
                render={
                  <button className="flex items-center gap-2 rounded-full bg-bg-orange px-4 py-2 text-sm font-semibold shadow-[4px_4px_0_var(--border-dark)] cursor-pointer hover:translate-y-0.5 transition hover:shadow-none">
                    <LuPlus />
                    New Topic
                  </button>
                }
              />
              <PopoverContent align="center" className="p-6">
                <TopicForm mode="create" handler={handleNewTopic} />
              </PopoverContent>
            </Popover>
          </div>
        ) : (
          <>
            <TopicsSidebar
              topics={topics}
              topicHandler={topicHandler}
              selectedTopic={selectedTopic?._id ?? null}
              handleNewTopic={handleNewTopic}
            />
            <DeckView
              decks={decks}
              selectedTopic={selectedTopic}
              handleNewDeck={handleNewDeck}
              handleEditTopic={handleEditTopic}
              handleDeleteTopic={handleDeleteTopic}
              handleEdtiDeck={handleEdtiDeck}
              handleDeleteDeck={handleDeleteDeck}
            />
          </>
        )}
      </section>
    </div>
  );
};

export default Dashboard;
