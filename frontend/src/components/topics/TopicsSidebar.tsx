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
  handleNewTopic: (data: Topic)=>void,
};

// COMPONENT
const TopicsSidebar = ({
  topics,
  topicHandler,
  selectedTopic,
  handleNewTopic,
}: TopicSidebarProps) => {

  // First Topic is selected if the user didn't select any topic manually
  useEffect(() => {
    if (!selectedTopic && topics.length > 0) {
      topicHandler(topics[0]);
    }
  }, [topics, selectedTopic, topicHandler]);

  return (
    <aside className="w-80 shrink-0 p-1">
      <div className="mb-3 flex items-center justify-between">
        {/* Section Title */}
        <h2 className="text-lg font-semibold">Topics</h2>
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
            <TopicAndDeckForm<Topic> route="topics" entityType="Topic" handler={handleNewTopic} mode="create"/>
          </PopoverContent>
        </Popover>
      </div>
      {/* List of Topic Cards */}
      <div className="flex flex-col h-full gap-y-2.5 p-1 min-h-0 overflow-y-auto">
        {topics &&
          topics.map((topic: Topic, index: number) => (
            <TopicCard
              key={topic._id}
              topic={topic}
              isSelected={
                selectedTopic ? selectedTopic === topic._id : index === 0
              }
              onSelect={topicHandler}
            />
          ))}
      </div>
    </aside>
  );
};

export default TopicsSidebar;