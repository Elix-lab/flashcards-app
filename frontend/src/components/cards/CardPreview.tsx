/*
 * VISTA DE LA CARD SELECCIONADA (a la derecha de la lista, en la página Cards)
 * ---------------------------------------------------------------------------
 * Muestra la card con forma de carta (rectángulo vertical de ancho fijo): front arriba
 * y back abajo. Está pensada para que los máximos de caracteres entren sin scroll.
 * Es solo para ver: editar y borrar se hace desde la lista (CardListItem).
 * En móvil no se muestra (hidden md:flex): ahí queda solo la lista.
 */
import type { Card } from "@/types";

// Tamaño de la carta: ancho fijo y proporción 5:7 (como una carta de verdad).
// shrink-0 evita que el flex la achique; la que se adapta es la lista.
// mx-* deja espacio vacío a los costados (entre la lista y la carta, y contra el borde).
// Con w-96 entran los máximos de cardSchema (150 / 250) sin scroll.
const cardShape =
  "hidden md:flex w-96 shrink-0 aspect-[5/7] self-start md:mx-8 lg:mx-16";

const CardPreview = ({ card }: { card: Card | null }) => {
  if (!card) {
    return (
      <div
        className={`${cardShape} items-center justify-center rounded-3xl border border-dashed border-border-card p-6 text-center text-sm text-text-muted`}
      >
        Select a card to see it here
      </div>
    );
  }

  return (
    <div
      className={`${cardShape} flex-col overflow-hidden rounded-3xl border border-border-dark bg-card shadow-[4px_4px_0_var(--border-dark)]`}
    >
      {/* Front: 2/5 de la altura (el back es más largo y se lleva 3/5).
          min-h-0 deja que overflow-y-auto funcione dentro del flex (scroll solo por si acaso). */}
      <div className="flex min-h-0 flex-[2] flex-col gap-2 overflow-y-auto p-6">
        <span className="text-xs font-bold uppercase text-text-muted">
          Front
        </span>
        {/* whitespace-pre-wrap respeta los saltos de línea; break-words corta palabras muy largas */}
        <p className="whitespace-pre-wrap break-words text-lg font-semibold">
          {card.front}
        </p>
      </div>
      {/* Back */}
      <div className="flex min-h-0 flex-[3] flex-col gap-2 overflow-y-auto border-t border-border-card bg-bg-lavender/30 p-6">
        <span className="text-xs font-bold uppercase text-text-muted">
          Back
        </span>
        <p className="whitespace-pre-wrap break-words text-base">{card.back}</p>
      </div>
    </div>
  );
};

export default CardPreview;
