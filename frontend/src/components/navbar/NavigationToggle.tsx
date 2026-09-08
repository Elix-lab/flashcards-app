export function NavigationToggle() {
  return (
    <div className="flex font-semibold rounded-full border border-border-card bg-card p-1.5">
      <button className="rounded-full bg-bg-dark px-5 py-2.5 text-sm dark:text-text text-text-inverse">
        My library
      </button>
      <button className="rounded-full px-5 py-1.5 text-sm text-text-muted">
        Practice
      </button>
    </div>
  );
}
