type Topic = {
  createdAt: string;
  description: string;
  name: string;
  updatedAt: string;
  _id: string;
  decksCount: number
};

const TopicCard = ({
  topic,
  isSelected,
  onSelect,
}: {
  topic: Topic;
  isSelected: boolean;
  onSelect: (topicId:string)=>void
}) => {
  return (
    <div
      onClick={() => onSelect(topic._id)}
      className={`cursor-pointer rounded-3xl border px-4 py-3 transition-all hover:-translate-y-0.5 ${
        isSelected
          ? "border-border-dark bg-card shadow-[3px_3px_0_var(--border-dark)]"
          : "border-border bg-muted-card"
      }`}
    >
      <div className="mb-1 flex items-center gap-2">
        <span
          className={`inline-block h-2.5 w-2.5 rounded-full ${isSelected ? "bg-bg-orange" : "bg-bg-orange/50"}`}
        />
        <span className="text-sm font-semibold">{topic.name}</span>
      </div>
      <p className="text-xs">{topic.decksCount} cards</p>
    </div>
  );
};

export default TopicCard;