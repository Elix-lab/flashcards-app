/*
 * PÁGINA DE CARDS ("/decks/:id")
 * ------------------------------
 * Se llega haciendo click en el título de un DeckItem. El id del deck viene en la URL.
 * Al entrar pide en paralelo el deck (GET /api/decks/:id) y sus cards
 * (GET /api/decks/:id/cards). Así funciona aunque se recargue la página.
 *   - DeckHeader: título/descripción del deck + editar deck
 *   - Botón "Add card" con un CardForm en un Popover
 *   - CardList (izquierda): la lista de cards. Click en una la selecciona; cada una
 *     se puede editar o borrar.
 *   - CardPreview (derecha): la card seleccionada con su front y su back.
 * Esta página es dueña del estado de las cards: los handlers de crear/editar/borrar
 * se pasan por props a CardForm y CardList.
 */
import { useNavigate, useParams } from "react-router";
import { useEffect, useState } from "react";
import { LuPlus } from "react-icons/lu";
import { ImSpinner2 } from "react-icons/im";
import { Button } from "@/components/ui/button";
import CardList from "@/components/cards/CardList";
import DeckHeader from "@/components/cards/DeckHeader";
import CardForm from "@/components/cards/CardForm";
import CardPreview from "@/components/cards/CardPreview";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { API_URL } from "@/lib/api";
import { useDeck } from "@/hooks/deck.hook";
import type { Card, Deck } from "@/types";

const Cards = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { handleEdtiDeck } = useDeck();
  const [deck, setDeck] = useState<Deck | null>(null);
  const [cards, setCards] = useState<Card[]>([]);
  // Guardamos solo el id de la card seleccionada, no la card entera: así, si se edita,
  // el preview muestra la versión nueva porque la busca en la lista.
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    if (!id) return;
    let ignore = false;

    const fetchDeckAndCards = async () => {
      setIsLoading(true);
      setIsError(false);
      try {
        // Las dos requests salen a la vez; esperamos a que terminen ambas.
        const [deckRes, cardsRes] = await Promise.all([
          fetch(`${API_URL}/decks/${id}`, { credentials: "include" }),
          fetch(`${API_URL}/decks/${id}/cards`, { credentials: "include" }),
        ]);
        if (!deckRes.ok || !cardsRes.ok) {
          throw new Error(`Error: ${deckRes.status} / ${cardsRes.status}`);
        }
        const deckData: Deck = await deckRes.json();
        const cardsData: Card[] = await cardsRes.json();
        if (ignore) return;
        setDeck(deckData);
        setCards(cardsData);
      } catch (error) {
        if (ignore) return;
        console.error(error);
        setIsError(true);
      } finally {
        if (!ignore) setIsLoading(false);
      }
    };

    fetchDeckAndCards();

    return () => {
      ignore = true;
    };
  }, [id]);

  // Card que se muestra en el preview. Si no hay ninguna seleccionada o la seleccionada
  // ya no existe (por ejemplo, se borró), se muestra la primera de la lista.
  const selectedCard =
    cards.find((card) => card._id === selectedCardId) ?? cards[0] ?? null;

  // Deck editado: actualizamos el de esta página y también el del context,
  // así el dashboard lo muestra actualizado al volver.
  const handleEditDeck = (data: Deck) => {
    setDeck(data);
    handleEdtiDeck(data);
  };

  // Handlers de cards: actualizan la lista sin volver a pedirla al backend.
  // Card nueva: va arriba (la lista está ordenada de la más nueva a la más vieja)
  // y queda seleccionada para verla en el preview.
  const handleNewCard = (card: Card) => {
    setCards((prev) => [card, ...prev]);
    setSelectedCardId(card._id);
  };

  const handleEditCard = (card: Card) => {
    setCards((prev) => prev.map((c) => (c._id === card._id ? card : c)));
  };

  const handleDeleteCard = (card: Card) => {
    setCards((prev) => prev.filter((c) => c._id !== card._id));
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-4 p-1">
      <Button
        onClick={() => navigate("/dashboard")}
        className="w-fit cursor-pointer"
      >
        Go back
      </Button>

      {isLoading ? (
        <span className="mx-auto p-4">
          <ImSpinner2 size={32} className="animate-spin" />
        </span>
      ) : null}

      {isError ? (
        <p className="mx-auto text-sm text-text-error">
          Error loading this deck. Please try again
        </p>
      ) : null}

      {deck && id && !isLoading ? (
        <>
          <div className="flex items-start justify-between">
            <DeckHeader deck={deck} handler={handleEditDeck} />
            <Popover>
              <PopoverTrigger
                render={
                  <button className="flex items-center gap-2 rounded-full bg-bg-orange px-4 py-2 text-sm font-semibold shadow-[4px_4px_0_var(--border-dark)] cursor-pointer text-text-inverse hover:translate-y-0.5 transition hover:shadow-none">
                    <LuPlus />
                    Add card
                  </button>
                }
              />
              <PopoverContent className="w-96">
                <CardForm mode="create" deckId={id} handler={handleNewCard} />
              </PopoverContent>
            </Popover>
          </div>
          {/* Lista a la izquierda (ocupa el espacio que sobra) y card seleccionada a la
              derecha (ancho fijo). En móvil solo se ve la lista. */}
          <div className="flex min-h-0 flex-1 gap-6">
            <div className="flex min-h-0 min-w-0 flex-1 flex-col">
              <CardList
                cardList={cards}
                deckId={id}
                selectedCardId={selectedCard?._id ?? null}
                handleSelectCard={setSelectedCardId}
                handleEditCard={handleEditCard}
                handleDeleteCard={handleDeleteCard}
              />
            </div>
            <CardPreview card={selectedCard} />
          </div>
        </>
      ) : null}
    </div>
  );
};

export default Cards;
