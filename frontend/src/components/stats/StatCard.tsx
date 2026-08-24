import { LuBookOpen, LuWalletCards } from "react-icons/lu";
import { PiCards } from "react-icons/pi";


interface StatCardProps {
  label: string;
  value: number;
  variant: "orange" | "lavender" | "dark";
  icon: "book" | "sparkles" | "flame";
}

const variantClasses = {
  orange: "bg-bg-orange",
  lavender: "bg-bg-lavender",
  dark: "bg-bg-dark text-text-inverse",
};

const iconMap = {
  book: (
    <LuBookOpen strokeWidth={2} size={30}/>
  ),
  sparkles: (
    <LuWalletCards strokeWidth={2} size={30}/>
  ),
  flame: (
    <PiCards strokeWidth={2} size={30}/>
  ),
};

export function StatCard({ label, value, variant, icon }: StatCardProps) {
  return (
    <div
      className={`flex flex-1 items-center justify-between rounded-4xl p-6 ${variantClasses[variant]}`}
    >
      <div>
        <p className="mb-4 text-xs font-bold uppercase">
          {label}
        </p>
        <p className="font-heading text-4xl font-black">{value}</p>
      </div>
      <div className="self-end">{iconMap[icon]}</div>
    </div>
  );
}
