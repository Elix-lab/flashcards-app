export function SearchBar() {
  return (
    <div className="flex flex-1 items-center rounded-full border border-border-card bg-card px-4 py-2.5 h-full">
      <input
        type="text"
        placeholder="Search cards..."
        className="text-sm px-1 text-primary outline-none w-full"
      />
    </div>
  );
}
