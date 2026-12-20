import { Outlet } from "react-router";
import { TopicProvider } from "@/context/topic.context";
import { DeckProvider } from "@/context/deck.context";

const ProvidersRoute = () => {
  return (
    <TopicProvider>
      <DeckProvider>
        <Outlet />
      </DeckProvider>
    </TopicProvider>
  );
};

export default ProvidersRoute;
