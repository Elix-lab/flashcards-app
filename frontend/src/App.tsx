import { AppLayout } from "./components/layout/AppLayout";
// import { Navbar } from "./components/navbar/Navbar";
// import { HeroSection } from "./components/hero/HeroSection";
// import { StatsRow } from "./components/stats/StatsRow";
// import { TopicsSidebar } from "./components/topics/TopicsSidebar";
// import { DeckView } from "./components/deck/DeckView";
// import { mockTopics, mockDeck, mockStats } from "./data/mockData";
import Dashboard from "./pages/Dashboard/Dashboard";

function App() {
  return (
    <AppLayout>
      <Dashboard/>
      {/* <Navbar />
      <HeroSection />
      <StatsRow stats={mockStats} />

      <section className="flex gap-8 py-6">
        <TopicsSidebar topics={mockTopics} />
        <DeckView deck={mockDeck} />
      </section> */}
    </AppLayout>
  );
}

export default App;
