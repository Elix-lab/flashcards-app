/*
 * Buscador de decks (SOLO VISUAL, SIN LÓGICA).
 * Está comentado en DeckView.tsx; para usarlo habría que agregarle estado
 * y filtrar la lista de decks por título.
 */
export function SearchBar() {
  return (
    <div className="flex flex-1 items-center rounded-full border border-border-card bg-card px-4 py-2.5 h-full">
      <input
        type="text"
        placeholder="Search decks..."
        className="text-sm px-1 outline-none w-full"
      />
    </div>
  );
}
