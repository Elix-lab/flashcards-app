import TopicsSidebar from "../../components/topics/TopicsSidebar";
import { HeroSection } from "../../components/hero/HeroSection";
import { DeckView } from "../../components/deck/DeckView";
import { Navbar } from "../../components/navbar/Navbar";
import StatsRow from "../../components/stats/StatsRow";
import { useState } from "react";

const Dashboard = () => {
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);

  const topicHandler = (topicId:string) => {
    setSelectedTopic(topicId)
  }

  return (
    <div className="max-w-6xl mx-auto">
      <Navbar />
      <HeroSection />
      <StatsRow />
      <section className="flex gap-8 py-6">
        <TopicsSidebar topicHandler={topicHandler} selectedTopic={selectedTopic}/>
        <DeckView selectedTopic={selectedTopic} />
      </section>
    </div>
  );
};

export default Dashboard;
