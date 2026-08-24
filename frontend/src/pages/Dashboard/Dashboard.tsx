import { Navbar } from "../../components/navbar/Navbar";
import { HeroSection } from "../../components/hero/HeroSection";
import { StatsRow } from "../../components/stats/StatsRow";
import { TopicsSidebar } from "../../components/topics/TopicsSidebar";
import { DeckView } from "../../components/deck/DeckView";
import { mockTopics, mockDeck, mockStats } from "../../data/mockData";

const Dashboard = () => {
  return (
    <div className="max-w-6xl mx-auto">
      <Navbar />
      <HeroSection />
      <StatsRow stats={mockStats} />
      <section className="flex gap-8 py-6">
        <TopicsSidebar topics={mockTopics} />
        <DeckView deck={mockDeck} />
      </section>
    </div>
  );
};

export default Dashboard;
