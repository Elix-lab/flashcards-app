import { LuPencil, LuTrash2 } from "react-icons/lu";
import type { Topic } from "../../types";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "#components/ui/popover";
import TopicAndDeckForm from "#components/TopicAndDeckForm";

type TopicHeaderProps = {
  selectedTopic: Topic;
  handleEditTopic: (data: Topic) => void;
};

export function TopicHeader({
  selectedTopic,
  handleEditTopic,
}: TopicHeaderProps) {
  return (
    <div className="flex items-center gap-3">
      <div>
        <h2 className="text-2xl font-black">{selectedTopic.title}</h2>
        <p className="mt-1 text-sm text-text-muted">
          {selectedTopic.description}
        </p>
      </div>
      <div className="[&>button]:hover:bg-muted-card self-start">
        <Popover>
          <PopoverTrigger
            render={
              <button className="text-text-muted rounded-full p-2 cursor-pointer">
                <LuPencil size={20} />
              </button>
            }
          />
          <PopoverContent>
            <TopicAndDeckForm entityType="Topic" route="topics" selectedTopic={selectedTopic} handler={handleEditTopic} mode='edit'/>
          </PopoverContent>
        </Popover>
        <button className="text-text-muted rounded-full p-2 cursor-pointer">
          <LuTrash2 size={20} />
        </button>
      </div>
    </div>
  );
}
