/*
 * DASHBOARD ("/dashboard")
 * ------------------------
 * Página principal. Es la "dueña" de todo el estado de topics y decks:
 *   - topics:        lista de topics del usuario (GET /api/topics)
 *   - selectedTopic: el topic que se está mirando
 *   - decks:         decks del topic seleccionado (GET /api/topics/:id/decks)
 *
 * Los formularios y botones de más abajo (TopicForm, DeckForm, DeckItem, TopicHeader)
 * hacen el request a la API ellos mismos y, cuando sale bien, avisan al Dashboard
 * llamando a uno de los handle* de acá. El Dashboard actualiza su estado local
 * para que la pantalla refleje el cambio sin volver a pedir todo al servidor.
 *
 * Camino de los handlers (prop drilling):
 *   Dashboard ─┬─ TopicsSidebar ── TopicForm             (handleNewTopic, topicHandler)
 *              └─ DeckView ─┬─ TopicHeader ── TopicForm  (handleEditTopic, handleDeleteTopic)
 *                           ├─ DeckForm                  (handleNewDeck)
 *                           └─ DeckList ── DeckItem ── DeckForm  (handleEdtiDeck, handleDeleteDeck)
 *
 * Layout: Navbar → HeroSection → StatsRow → [TopicsSidebar | DeckView]
 */
import TopicsSidebar from "@/components/topics/TopicsSidebar";
import { HeroSection } from "@/components/hero/HeroSection";
import DeckView from "@/components/deck/DeckView";
import { Navbar } from "@/components/navbar/Navbar";
import StatsRow from "@/components/stats/StatsRow";
import { LuPlus } from "react-icons/lu";
import { ImSpinner2 } from "react-icons/im";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import TopicForm from "@/components/topics/TopicForm";
import { useTopic } from "@/hooks/topic.hook";

const Dashboard = () => {
  const { isLoading, error, topics, handleNewTopic } = useTopic();

  // RENDER
  // Mientras cargan los topics: mismo layout pero con un spinner en lugar del contenido.
  if (isLoading) {
    return (
      <div className="max-w-6xl mx-auto">
        <Navbar />
        <HeroSection />
        <StatsRow />
        <section className="flex justify-center gap-8 py-6">
          <span className="text-2xl font-bold animate-pulse">
            <ImSpinner2 size={36} className="animate-spin" />
          </span>
        </section>
      </div>
    );
  }

  // Si falló la carga de topics: mensaje de error.
  if (error) {
    return (
      <div className="max-w-6xl mx-auto">
        <Navbar />
        <HeroSection />
        <StatsRow />
        <section className="flex justify-center gap-8 py-6">
          <span className="text-text-error">
            An Error has occurred while loading the topics. (Please try
            refreshing the page.)
          </span>
        </section>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <Navbar />
      <HeroSection />
      <StatsRow />
      <section className="flex flex-col md:flex-row justify-center gap-4 py-6 min-h-0 max-h-180">
        {/* Sin topics todavía: invitación a crear el primero. Si hay: sidebar + vista de decks. */}
        {topics?.length === 0 ? (
          <div className="flex flex-col items-center gap-3">
            <h2 className="text-4xl font-bold">Add a new topic</h2>
            <Popover>
              <PopoverTrigger
                render={
                  <button className="flex items-center gap-2 rounded-full bg-bg-orange px-4 py-2 text-sm font-semibold shadow-[4px_4px_0_var(--border-dark)] cursor-pointer hover:translate-y-0.5 transition hover:shadow-none">
                    <LuPlus />
                    New Topic
                  </button>
                }
              />
              <PopoverContent align="center" className="p-6">
                <TopicForm mode="create" handler={handleNewTopic} />
              </PopoverContent>
            </Popover>
          </div>
        ) : (
          <>
            <TopicsSidebar />
            <DeckView />
          </>
        )}
      </section>
    </div>
  );
};

export default Dashboard;
