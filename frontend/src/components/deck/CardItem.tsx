interface CardItemProps {
  index: number;
  question: string;
  answer: string;
  status: "new" | "learning" | "mastered";
}

export function CardItem({ index, question, answer, status }: CardItemProps) {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-border bg-background px-4 py-3">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange text-xs font-bold text-on-dark">
        {String(index).padStart(2, "0")}
      </div>

      <div className="flex-1">
        <p className="text-sm font-semibold text-primary">{question}</p>
        <p className="text-xs text-secondary">{answer}</p>
      </div>

      <div className="flex items-center gap-3">
        {status === "new" && (
          <span className="rounded-md bg-card px-2 py-0.5 text-xs font-medium text-secondary">
            New
          </span>
        )}
        <button className="text-secondary">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M11.5 1.5L14.5 4.5L5 14H2V11L11.5 1.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          </svg>
        </button>
        <button className="text-secondary">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M2 4H14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M5.333 4V2.667C5.333 2.313 5.474 1.973 5.724 1.723C5.974 1.473 6.314 1.333 6.667 1.333H9.333C9.687 1.333 10.027 1.473 10.277 1.723C10.527 1.973 10.667 2.313 10.667 2.667V4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M12.667 4V13.333C12.667 13.687 12.527 14.027 12.277 14.277C12.027 14.527 11.687 14.667 11.333 14.667H4.667C4.313 14.667 3.973 14.527 3.723 14.277C3.473 14.027 3.333 13.687 3.333 13.333V4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}
