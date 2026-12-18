/* 
Cards shown in the Stats section
*/

import { LuBookOpen, LuWalletCards } from "react-icons/lu";
import { PiCards } from "react-icons/pi";
import { ImSpinner2 } from "react-icons/im";

export type StatCardProps = {
  label: "Topics" | "Decks" | "Cards";
  stat: number | undefined;
  isLoading: boolean;
  isError: boolean;
};

// Estilo e ícono de cada tipo de tarjeta. `label` funciona como clave.
const variants = {
  Topics: {
    label: "Topics",
    style: "bg-bg-orange",
    icon: <LuBookOpen strokeWidth={2} size={30} />,
  },
  Decks: {
    label: "Decks",
    style: "bg-bg-lavender",
    icon: <LuWalletCards strokeWidth={2} size={30} />,
  },
  Cards: {
    label: "Cards",
    style: "bg-bg-dark text-text-inverse dark:text-text",
    icon: <PiCards strokeWidth={2} size={30} />,
  },
};

const StatCard = ({ label, stat, isLoading, isError }: StatCardProps) => {
  const { style, icon } = variants[label];
  return (
    <div
      className={`flex flex-1 items-center justify-between rounded-4xl p-6 ${style} h-30`}
    >
      <div className="flex flex-col justify-between h-full">
        <p className="mb-4 text-xs font-bold uppercase">{label}</p>
        {/* Si hubo error muestra "...", si está cargando un spinner, y si no el número. */}
        <p className="font-heading text-4xl font-black">
          {isError ? "..." : isLoading ? <ImSpinner2 size={36} className="animate-spin"/> : stat}
        </p>
      </div>
      <div className="self-end">{icon}</div>
    </div>
  );
};

export default StatCard;
