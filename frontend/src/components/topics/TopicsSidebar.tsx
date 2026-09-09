/*
 Section for displaying Last Topics 
Also allows the user to create new ones
 */

import { useEffect } from "react";
import TopicCard from "./TopicCard";
import type { Topic } from "../../types";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "#components/ui/popover";
import TopicAndDeckForm from "#components/TopicAndDeckForm";

// Types
type TopicSidebarProps = {
  topics: Topic[];
  topicHandler: (topic: Topic) => void;
  selectedTopic: string | null;
  handleNewTopic: (data: Topic)=>void
};

// COMPONENT
const TopicsSidebar = ({
  topics,
  topicHandler,
  selectedTopic,
  handleNewTopic
}: TopicSidebarProps) => {

  // Handlers
  const handleSelect = (topic: Topic) => {
    topicHandler(topic);
  };

  // First Topic is selected if the user didn't select any topic manually
  useEffect(() => {
    if (!selectedTopic) {
      topicHandler(topics[0]);
    }
  }, [topics, selectedTopic, topicHandler]);

  return (
    <aside className="w-64 shrink-0">
      <div className="mb-3 flex items-center justify-between">
        {/* Section Title */}
        <h2 className="text-lg font-semibold">Latest Topics</h2>
        {/* Form | Popover */}
        <Popover>
          <PopoverTrigger
            render={
              <button className="flex h-7 w-7 items-center text-text-inverse justify-center rounded-full bg-bg-orange text-lg font-semibold cursor-pointer hover:shadow-none hover:translate-y-0.5 transition shadow-[1.5px_1.5px_0_var(--border-dark)]">
                +
              </button>
            }
          />
          <PopoverContent align="center" className="p-6">
            <TopicAndDeckForm<Topic> route="topics" entityType="Topic" newEntity={handleNewTopic}/>
          </PopoverContent>
        </Popover>
      </div>
      {/* List of Topic Cards */}
      <div className="flex flex-col gap-y-2.5">
        {topics &&
          topics.map((topic: Topic, index: number) => (
            <TopicCard
              key={topic._id}
              topic={topic}
              isSelected={
                selectedTopic ? selectedTopic === topic._id : index === 0
              }
              onSelect={handleSelect}
            />
          ))}
      </div>
    </aside>
  );
};

export default TopicsSidebar;