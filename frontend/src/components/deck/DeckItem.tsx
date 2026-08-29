import { LuPencil, LuTrash2 } from "react-icons/lu";

type DeckItemProps = {
  index: number;
  name: string;
  description: string
}

const DeckItem = ({ index, name, description }: DeckItemProps) => {
  return (
    <div className="flex items-center gap-4 rounded-3xl border border-border-card bg-card px-4 py-3 hover:border-border-dark transition-colors">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-bg-lavender text-xs font-bold">
        {/* {String(index).padStart(2, "0")} */}
        <span>{String(index+1).padStart(2, '0')}</span>
      </div>

      <div className="flex-1">
        <p className="text-sm font-semibold">{name}</p>
        <p className="text-xs text-text-muted">{description}</p>
      </div>

      <div className="flex items-center gap-1 [&>button]:hover:bg-muted-card">
        <button className="text-text-muted rounded-full p-1 cursor-pointer">
          <LuPencil />
        </button>
        <button className="text-text-muted rounded-full p-1 cursor-pointer">
          <LuTrash2 />
        </button>
      </div>
    </div>
  );
};

export default DeckItem;

// import { LuPencil, LuTrash2 } from "react-icons/lu";

// interface CardItemProps {
//   index: number;
//   question: string;
//   answer: string;
//   status: "new" | "learning" | "mastered";
// }

// export function DeckItem({ index, question, answer, status }: CardItemProps) {
//   return (
// <div className="flex items-center gap-4 rounded-3xl border border-border-card bg-card px-4 py-3 hover:border-border-dark transition-colors">
//   <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-bg-lavender text-xs font-bold">
//     {String(index).padStart(2, "0")}
//   </div>

//   <div className="flex-1">
//     <p className="text-sm font-semibold">{question}</p>
//     <p className="text-xs text-text-muted">{answer}</p>
//   </div>

//   <div className="flex items-center gap-1 [&>button]:hover:bg-muted-card">
//     {status === "new" && (
//       <span className="rounded-full bg-muted-card px-2 py-0.5 text-xs font-medium text-secondary">
//         New
//       </span>
//     )}
//     <button className="text-text-muted rounded-full p-1 cursor-pointer">
//       <LuPencil/>
//     </button>
//     <button className="text-text-muted rounded-full p-1 cursor-pointer">
//       <LuTrash2/>
//     </button>
//   </div>
// </div>
//   );
// }
