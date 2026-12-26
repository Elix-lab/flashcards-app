import type { Deck, Topic } from "@/types";

type CardForm = {
  mode: "create" | "edit";
  selectedDeck?: Deck;
  handler: (data: Deck) => void;
};

const CardForm = ({mode, selectedDeck, handler}: CardForm) => {
    const handleSubmit = () => {}

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col justify-center gap-1.5 font-medium text-sm"
    >
      <span className="font-semibold uppercase text-base">
        {mode === "create" ? "Add Deck" : "Edit Deck"}
      </span>
      {/* Topic Title */}
      <div className="flex flex-col gap-y-0.5">
        <div className="flex justify-between text-muted-foreground">
          <label
            htmlFor="title"
            className="px-1 after:content-['*'] after:ml-1 after:text-xs after:text-text-error"
          >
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
          <label
            htmlFor="description"
            className="px-1 after:content-['*'] after:ml-1 after:text-xs after:text-text-error"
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
          // Texto del botón: "Create" o "Edit".
          mode.charAt(0).toUpperCase() + mode.slice(1)
        )}
      </Button>
      {isError ? (
        <p className="mx-auto text-xs text-text-error">
          Error {mode === "create" ? "creating" : "editing"} Deck. Please try
          again
        </p>
      ) : null}
    </form>
  );
};

export default CardForm;
