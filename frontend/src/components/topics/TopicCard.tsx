/*
 * Tarjeta de un topic en el sidebar (la usa TopicsSidebar).
 * Al hacer click llama a onSelect(topic) → Dashboard lo marca como seleccionado.
 * isSelected cambia el estilo (borde oscuro + sombra) y el color del puntito.
 */
import type { Topic } from "../../types";


const TopicCard = ({
  topic,
  isSelected,
  onSelect,
}: {
  topic: Topic;
  isSelected: boolean;
  onSelect: (topic: Topic)=>void
}) => {
  return (
    <div
      onClick={() => onSelect(topic)}
      className={`cursor-pointer rounded-3xl min-w-60 border px-4 py-3 transition-all hover:-translate-y-0.5 ${
        isSelected
          ? "border-border-dark bg-card shadow-[3px_3px_0_var(--border-dark)]"
          : "border-border bg-muted-card"
      }`}
    >
      <div className="mb-1 flex items-center gap-2">
        <span
          className={`inline-block h-2.5 w-2.5 rounded-full ${isSelected ? "bg-bg-orange" : "bg-bg-orange/50"}`}
        />
        <span className="text-sm font-semibold">{topic.title}</span>
      </div>
      {/* OJO: muestra decksCount (cantidad de decks) pero el texto dice "cards". */}
      <p className="text-xs">{topic.decksCount} cards</p>
    </div>
  );
};

export default TopicCard;
