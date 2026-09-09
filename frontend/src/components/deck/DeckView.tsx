import { TopicHeader } from "./TopicHeader";
import { SearchBar } from "./SearchBar";
import { LuPlus } from "react-icons/lu";
import { useEffect, useState } from "react";
import { API_URL } from "../../lib/api";
import DeckList from "./DeckList";
import type { Deck, Topic } from "../../types";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "#components/ui/popover";
import TopicAndDeckForm from "#components/TopicAndDeckForm";

type DeckViewProps = {
  selectedTopic: Topic | null;
};

const DeckView = ({ selectedTopic }: DeckViewProps) => {
  const [decks, setDecks] = useState<Deck[]>([]);

  useEffect(() => {
    let ignore = false;

    const fetchDecks = async () => {
      try {
        const res = await fetch(
          `${API_URL}/topics/${selectedTopic?._id}/decks`,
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

  const handleNewDeck = (data:Deck)=>{
    setDecks(prev=> [...prev,data])
  }

  return selectedTopic ? (
    <div className="flex-1">
      <div className="mb-3 flex items-start justify-between">
        <div>
          <TopicHeader
            topicName={selectedTopic?.title ?? null}
            topicDescription={selectedTopic?.description ?? null}
          />
        </div>
        <Popover>
          <PopoverTrigger
            render={
              <button className="flex items-center gap-2 rounded-full bg-bg-orange px-4 py-2 text-sm font-semibold shadow-[4px_4px_0_var(--border-dark)] cursor-pointer text-text-inverse hover:translate-y-0.5 transition hover:shadow-none">
                <LuPlus />
                New Deck
              </button>
            }
          />
          <PopoverContent>
            <TopicAndDeckForm<Deck> route="decks" entityType="Deck" topicId={selectedTopic._id} newEntity={handleNewDeck}/>
          </PopoverContent>
        </Popover>
      </div>

      <div className="mb-4 flex items-center gap-2 h-12">
        <SearchBar />
        <button className="flex items-center gap-2 h-full rounded-full border border-dark bg-card px-4 py-2.5 text-sm font-semibold hover:bg-muted-card transition-colors cursor-pointer">
          Search
        </button>
      </div>

      {decks ? <DeckList decks={decks} /> : null}
    </div>
  ) : null;
}

export default DeckView;
