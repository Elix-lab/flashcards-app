import { LuPencil, LuTrash2 } from "react-icons/lu";

interface DeckHeaderProps {
  name: string;
}

export function DeckHeader({ name }: DeckHeaderProps) {
  return (
    <div className="flex items-center gap-3 [&>div>button]:hover:bg-muted-card">
      <h2 className="font-heading text-2xl font-black text-primary">{name}</h2>
      <div>
        <button className="text-text-muted rounded-full p-2 cursor-pointer">
          <LuPencil size={20}/>
        </button>
        <button className="text-text-muted rounded-full p-2 cursor-pointer">
          <LuTrash2 size={20}/>
        </button>
      </div>
    </div>
  );
}
