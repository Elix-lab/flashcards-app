export function SearchBar() {
  return (
    <div className="flex items-center gap-2 rounded-xl border border-border bg-background px-4 py-2.5">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="7" cy="7" r="5" className="stroke-secondary" strokeWidth="1.5" />
        <path d="M11 11L14 14" className="stroke-secondary" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      <input
        type="text"
        placeholder="Search cards..."
        className="flex-1 bg-transparent text-sm text-primary outline-none"
        readOnly
      />
    </div>
  );
}
