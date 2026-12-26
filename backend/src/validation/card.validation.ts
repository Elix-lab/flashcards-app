/*
 * Validación (Zod) del body para crear o editar una card.
 * trim() saca espacios de los bordes antes de chequear el largo,
 * así "   " cuenta como vacío y no pasa el min(1).
 */
import { z } from "zod";

export const cardSchema = z.object({
  front: z.string().trim().min(1).max(200),
  back: z.string().trim().min(1).max(500),
});

export const cardParamsSchema = z.object({
  deckId: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid Deck ID"),
  cardId: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid Card ID"),
});
