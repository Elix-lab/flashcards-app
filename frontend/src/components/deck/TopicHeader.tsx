import { LuPencil, LuTrash2 } from "react-icons/lu";

type TopicHeaderProps = {
  topicName: string|null;
  topicDescription:string|null;
}

export function TopicHeader({ topicName, topicDescription }: TopicHeaderProps) {
  return (
    <div className="flex items-center gap-3">
      <div>
        <h2 className="text-2xl font-black">
          {topicName}
        </h2>
        <p className="mt-1 text-sm text-text-muted">{topicDescription}</p>
      </div>
      <div className="[&>button]:hover:bg-muted-card self-start">
        <button className="text-text-muted rounded-full p-2 cursor-pointer">
          <LuPencil size={20} />
        </button>
        <button className="text-text-muted rounded-full p-2 cursor-pointer">
          <LuTrash2 size={20} />
        </button>
      </div>
    </div>
  );
}
