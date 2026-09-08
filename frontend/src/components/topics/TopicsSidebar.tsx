/*
 Section for displaying Last Topics 
Also allows the user to create new ones
 */

import { useEffect, useState } from "react";
import TopicCard from "./TopicCard";
import type { Topic } from "../../types";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "#components/ui/popover";
import { Button } from "#components/ui/button";
import { API_URL } from "#lib/api";
import { ImSpinner2 } from "react-icons/im";

// Types
type TopicSidebarProps = {
  topics: Topic[];
  topicHandler: (topic: Topic) => void;
  selectedTopic: string | null;
};

// Initial form data
const initialFormData = {
  title: "",
  description: "",
};

// COMPONENT
const TopicsSidebar = ({
  topics,
  topicHandler,
  selectedTopic,
}: TopicSidebarProps) => {
  // Variables & States
  const titleMaxLength: number = 25;
  const descriptionMaxLength: number = 60;
  const [formData, setFormData] = useState<{
    title: string;
    description: string;
  }>(initialFormData);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  // Handlers
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };
  const handleSelect = (topic: Topic) => {
    topicHandler(topic);
  };
  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      setIsError(false);
      setIsLoading(true);
      const res = await fetch(`${API_URL}/topics`, {
        method: "post",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (!res.ok) {
        setIsLoading(false);
        setIsError(true);
        throw new Error(`Error: ${res.status}}`);
      }
      setIsError(false)
      setIsLoading(false)
      setFormData(initialFormData)
    } catch (error) {
      console.error(error)
      setIsLoading(false)
      setIsError(true)
    }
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
            <form
              onSubmit={handleSubmit}
              className="flex flex-col justify-center gap-1.5 font-medium text-sm"
            >
              <span className="font-semibold uppercase text-base">
                Add Topic
              </span>
              {/* Topic Title */}
              <div className="flex flex-col gap-y-0.5">
                <div className="flex justify-between text-muted-foreground">
                  <label htmlFor="title" className="px-1">
                    Title
                  </label>
                  <span className="font-normal">
                    {formData.title.length}/{titleMaxLength}
                  </span>
                </div>
                <input
                  type="text"
                  name="title"
                  id="title"
                  maxLength={titleMaxLength}
                  className="border border-border rounded-lg bg-card px-3 py-2.5 h-10"
                  value={formData.title}
                  onChange={handleChange}
                />
              </div>
              {/* Topic Description */}
              <div className="flex flex-col gap-y-0.5">
                <div className="flex justify-between text-muted-foreground">
                  <label
                    htmlFor="description"
                    className="px-1 text-muted-foreground"
                  >
                    Description
                  </label>
                  <span className="font-normal">
                    {formData.description.length}/{descriptionMaxLength}
                  </span>
                </div>
                <textarea
                  name="description"
                  id="description"
                  rows={3}
                  maxLength={descriptionMaxLength}
                  className="resize-none border border-border rounded-lg px-3 py-2.5"
                  value={formData.description}
                  onChange={handleChange}
                />
              </div>
              {/* Create Topic button */}
              <Button type="submit" className="mt-2 cursor-pointer" disabled={isLoading}>
                {isLoading ? <span className="text-2xl font-bold animate-pulse"><ImSpinner2 size={36} className="animate-spin"/></span> : 'Create'}
              </Button>
              {isError ? <p className="mx-auto text-xs text-text-error">Error creating Topic. Please try again</p> : null}
            </form>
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
