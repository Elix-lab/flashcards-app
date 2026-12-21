/*
 * Validación (Zod) del body para crear una card.
 * trim() saca espacios de los bordes antes de chequear el largo,
 * así "   " cuenta como vacío y no pasa el min(1).
 */
import { z } from "zod";

export const cardSchema = z.object({
  front: z.string().trim().min(1).max(200),
  back: z.string().trim().min(1).max(500),
});

