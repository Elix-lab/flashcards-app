/*
 * VISTA DE DECKS (columna derecha del dashboard)
 * ----------------------------------------------
 * Muestra el topic seleccionado y sus decks:
 *   - TopicHeader: título/descripción del topic + editar/borrar topic
 *   - Botón "New Deck" con un DeckForm en un Popover
 *   - DeckList: la lista de decks
 * No tiene estado propio: todo viene por props desde Dashboard y se reparte
 * a los hijos. Si no hay topic seleccionado, no renderiza nada.
 */
import { TopicHeader } from "./TopicHeader";
// import { SearchBar } from "./SearchBar";
import { LuPlus } from "react-icons/lu";
import DeckList from "./DeckList";
import type { Deck, Topic } from "../../types";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "#components/ui/popover";
import DeckForm from "#components/deck/DeckForm";

type DeckViewProps = {
  decks: Deck[];
  selectedTopic: Topic | null;
  handleNewDeck: (data: Deck) => void;
  handleEditTopic: (data: Topic) => void;
  handleDeleteTopic: (data: Topic) => void;
  handleEdtiDeck: (data: Deck) => void;
  handleDeleteDeck: (data: Deck) => void;
};

const DeckView = ({
  decks,
  handleNewDeck,
  selectedTopic,
  handleEditTopic,
  handleDeleteTopic,
  handleEdtiDeck,
  handleDeleteDeck,
}: DeckViewProps) => {
  return selectedTopic ? (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden p-1">
      <div className="mb-3 flex items-start justify-between">
        <div>
          <TopicHeader
            selectedTopic={selectedTopic}
            handleEditTopic={handleEditTopic}
            handleDeleteTopic={handleDeleteTopic}
          />
        </div>
        <Popover>
          <PopoverTrigger
            render={
              <button className="flex items-center gap-2 rounded-full bg-bg-orange px-4 py-2 text-sm font-semibold shadow-[4px_4px_0_var(--border-dark)] cursor-pointer text-text-inverse hover:translate-y-0.5 transition hover:shadow-none">
                <LuPlus />
                New Deck
              </button>
            }
          />
          <PopoverContent>
            <DeckForm
              mode="create"
              selectedTopic={selectedTopic}
              handler={handleNewDeck}
            />
          </PopoverContent>
        </Popover>
      </div>

      {/* Buscador de decks: desactivado por ahora (SearchBar no tiene lógica todavía). */}
      {/* <div className="mb-4 flex items-center gap-2 h-12">
        <SearchBar />
        <button className="flex items-center gap-2 h-full rounded-full border border-dark bg-card px-4 py-2.5 text-sm font-semibold hover:bg-muted-card transition-colors cursor-pointer">
          Search
        </button>
      </div> */}

      {decks ? (
        <DeckList
          handleEdtiDeck={handleEdtiDeck}
          handleDeleteDeck={handleDeleteDeck}
          decks={decks}
        />
      ) : null}
    </div>
  ) : null;
};

export default DeckView;
