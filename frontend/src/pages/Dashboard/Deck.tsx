/*
 * PÁGINA DE DECK ("/deck") (EN CONSTRUCCIÓN)
 * ------------------------------------------
 * Se llega haciendo click en el título de un DeckItem.
 * Por ahora solo muestra un gif y un botón para volver al dashboard.
 * Idea a futuro: mostrar/estudiar las cards de un deck. Para eso la ruta
 * debería llevar el id (ej: /decks/:deckId) y leerlo con useParams().
 */
import { useNavigate } from "react-router";
import { Button } from "@/components/ui/button";

const Deck = () => {
  const navigate = useNavigate();

  return (
    <div className="">
      <Button onClick={() => navigate("/dashboard")}>Go back</Button>
      <div className="flex flex-col justify-center items-center">
      <img src="/coding.gif" alt="gif of a character coding" />
      <span className="text-4xl front-bold text-center">
        This page is under development
      </span>
      </div>
    </div>
  );
};

export default Deck;
