import { ImSpinner2 } from "react-icons/im";
import { Button } from "./ui/button";
import { API_URL } from "#lib/api";
import {  useState } from "react";
import type { Topic, Deck } from "../types";

type TopicAndDeckFormProps<T extends Topic | Deck> = {
  route: string;
  entityType: "Topic" | "Deck";
  selectedTopic?: Topic;
  selectedDeck?: Deck;
  handler: (data: T) => void;
  mode: "create" | "edit";
};

// COMPONENT
const TopicAndDeckForm = <T extends Topic | Deck>({
  route,
  entityType,
  selectedTopic,
  selectedDeck,
  handler,
  mode,
}: TopicAndDeckFormProps<T>) => {
  // Initial form data
  const initialFormData = {
    default: {
      title: "",
      description: "",
    },
    topic: {
      title: selectedTopic?.title ?? '',
      description: selectedTopic?.description ?? '',
    },
    deck: {
      title: selectedDeck?.title ?? '',
      description: selectedDeck?.description ?? '',
    }
  };

  // Variables & States
  const titleMaxLength: number = 25;
  const descriptionMaxLength: number = 60;
  const [formData, setFormData] = useState<{
    title: string;
    description: string;
  }>(mode==='create'? initialFormData.default : entityType==='Topic' ? initialFormData.topic : initialFormData.deck);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const topicId = selectedTopic?._id;
  const deckId = selectedDeck?._id
  const emptyInput = formData.title.trim() === '' || formData.description.trim() === ''
  // const sameData = formData.title !== selectedTopic?.title || formData.description !== selectedTopic?.description
  const sameData = formData.title !== (entityType==='Topic' ? selectedTopic?.title : selectedDeck?.title) || formData.description !== (entityType==='Topic' ? selectedTopic?.description : selectedDeck?.description)

  const editFetch = () => {
    return fetch(route === 'topics' ? `${API_URL}/topics/${topicId}` : `${API_URL}/${route}/${deckId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });
  };
  const createFetch = () => {
    return fetch(
      `${API_URL}/${topicId ? "topics/" + topicId + "/" : ""}${route}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      },
    );
  };

  // Handlers
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };
  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if(emptyInput) {
      mode==='create'? initialFormData.default : entityType==='Topic' ? initialFormData.topic : initialFormData.deck
      setIsError(true)
      return
    }
    try {
      setIsError(false);
      setIsLoading(true);
      const res = mode === "create" ? await createFetch() : await editFetch();
      if (!res.ok) {
        setIsLoading(false);
        setIsError(true);
        throw new Error(`Error: ${res.status}`);
      }
      const data = (await res.json()) as T;
      handler(data);
      setIsError(false);
      setIsLoading(false);
      {mode === 'create' && setFormData(initialFormData.default)};
    } catch (error) {
      console.error(error);
      setIsLoading(false);
      setIsError(true);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col justify-center gap-1.5 font-medium text-sm"
    >
      <span className="font-semibold uppercase text-base">
        Add {entityType}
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
          required
        />
      </div>
      {/* Topic Description */}
      <div className="flex flex-col gap-y-0.5">
        <div className="flex justify-between text-muted-foreground">
          <label htmlFor="description" className="px-1 text-muted-foreground">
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
          required
        />
      </div>
      {/* Create Topic button */}
      <Button
        type="submit"
        className="mt-2 cursor-pointer"
        disabled={isLoading || emptyInput || !sameData}
      >
        {isLoading ? (
          <span className="text-2xl font-bold animate-pulse">
            <ImSpinner2 size={36} className="animate-spin" />
          </span>
        ) : (
          mode.charAt(0).toUpperCase() + mode.slice(1)
        )}
      </Button>
      {isError ? (
        <p className="mx-auto text-xs text-text-error">
          Error. Please try again
        </p>
      ) : null}
    </form>
  );
};

export default TopicAndDeckForm;
