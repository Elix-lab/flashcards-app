import { useState, useEffect } from "react";
import { API_URL } from "../../lib/api";
import TopicCard from "./TopicCard";

type Topic = {
  createdAt: string;
  description: string;
  name: string;
  updatedAt: string;
  _id: string;
  decksCount: number
};
type TopicSidebarProps = {
  topicHandler: (topicId:string) => void;
  selectedTopic: string | null
}

const TopicsSidebar = ({topicHandler, selectedTopic}: TopicSidebarProps) => {
  const [topics, setTopics] = useState<Topic[] | null>(null);

  useEffect(()=>{
    if(!selectedTopic && topics && topics.length > 0){
      topicHandler(topics[0]._id)
    }
  },[topics, selectedTopic, topicHandler])

  const handleSelect = (topicId: string) => {
    topicHandler(topicId);
  };

  useEffect(() => {
    let ignore = false;
    const fetchTopics = async () => {
      try {
        const res = await fetch(`${API_URL}/topics`);
        if (!res.ok) {
          throw new Error(`Error: ${res.status}`);
        }
        const data = await res.json();
        if (!ignore) {
          setTopics(data);
        }
      } catch (error) {
        console.error(error);
      }
    };
    fetchTopics();
    return () => {
      ignore = true;
    };
  }, []);

  return (
    <aside className="w-64 shrink-0">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg font-semibold">Latest Topics</h2>
        <button className="flex h-7 w-7 items-center justify-center rounded-full border border-border text-lg font-semibold text-secondary cursor-pointer hover:bg-muted-card transition-colors">
          +
        </button>
      </div>
      <div className="flex flex-col gap-y-2.5">
        {topics &&
          topics.map((topic,index) => (
            <TopicCard
              key={topic._id}
              topic={topic}
              isSelected={selectedTopic ? selectedTopic === topic._id : index===0}
              onSelect={handleSelect}
            />
          ))}
      </div>
    </aside>
  );
};

export default TopicsSidebar;