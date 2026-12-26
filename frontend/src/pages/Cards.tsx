/*
 * PÁGINA DE DECK ("/deck") (EN CONSTRUCCIÓN)
 * ------------------------------------------
 * Se llega haciendo click en el título de un DeckItem.
 * Por ahora solo muestra un gif y un botón para volver al dashboard.
 * Idea a futuro: mostrar/estudiar las cards de un deck. Para eso la ruta
 * debería llevar el id (ej: /decks/:deckId) y leerlo con useParams().
 */
import { useNavigate, useParams } from "react-router";
import { Button } from "@/components/ui/button";
import CardList from "@/components/cards/CardList";
import { useEffect, useState } from "react";

const Cards = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [loading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [cards, setCards] = useState([]);

  useEffect(() => {
    let ignore = false;
    setIsLoading(true);
    setIsError(false);
    if (!id) return;
    const getCardList = async () => {
      try {
        const res = await fetch(`http://localhost:8080/api/decks/${id}/cards`, {credentials: 'include'});
        if (!res.ok) {
          throw new Error(`Error: ${res.status}`);
        }
        const data = await res.json();
        if (ignore) return;
        setCards(data);
        setIsLoading(false);
        setIsError(false);
      } catch (error) {
        if (ignore) return;
        setIsError(true);
        setIsLoading(false);
        console.log(error);
      }
    };

    getCardList();

    return () => {
      ignore = true;
    };
  }, [id]);

  return (
    <div className="flex flex-col">
      <Button onClick={() => navigate("/dashboard")} className="w-fit cursor-pointer">Go back</Button>
      {cards && id ? 
      <div>
        <CardList cardList={cards} deckId={id}/>
      </div> : null
      }
    </div>
  );
};

export default Cards;
