interface StatCardProps {
  label: string;
  value: number;
  variant: "orange" | "lavender" | "dark";
  icon: "book" | "sparkles" | "flame";
}

const variantClasses = {
  orange: "bg-orange text-on-dark",
  lavender: "bg-lavender text-dark",
  dark: "bg-dark text-on-dark",
};

const iconMap = {
  book: (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 6C4 4.89543 4.89543 4 6 4H12V24H6C4.89543 24 4 23.1046 4 22V6Z" stroke="currentColor" strokeWidth="2" />
      <path d="M12 4H18C19.1046 4 20 4.89543 20 6V22C20 23.1046 19.1046 24 18 24H12V4Z" stroke="currentColor" strokeWidth="2" />
      <path d="M20 7H22C23.1046 7 24 7.89543 24 9V22C24 23.1046 23.1046 24 22 24H20" stroke="currentColor" strokeWidth="2" />
    </svg>
  ),
  sparkles: (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M14 2L16.5 10.5L25 14L16.5 17.5L14 26L11.5 17.5L3 14L11.5 10.5L14 2Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M22 3L23 6L26 7L23 8L22 11L21 8L18 7L21 6L22 3Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  ),
  flame: (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M14 2C14 2 8 10 8 16C8 19.3137 10.6863 22 14 22C17.3137 22 20 19.3137 20 16C20 10 14 2 14 2Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M14 22C12.3431 22 11 20.6569 11 19C11 16.5 14 14 14 14C14 14 17 16.5 17 19C17 20.6569 15.6569 22 14 22Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  ),
};

export function StatCard({ label, value, variant, icon }: StatCardProps) {
  return (
    <div
      className={`flex flex-1 items-center justify-between rounded-2xl px-6 py-5 ${variantClasses[variant]}`}
    >
      <div>
        <p className="mb-1 text-xs font-bold uppercase tracking-wider">
          {label}
        </p>
        <p className="font-heading text-5xl font-black">{value}</p>
      </div>
      <div>{iconMap[icon]}</div>
    </div>
  );
}
