/*
 * Validación (Zod) del formulario de cards (CardForm.tsx).
 * Tiene que coincidir con backend/src/validation/card.validation.ts.
 * Los máximos (150 / 250) también están repetidos en CardForm como maxLength de los inputs,
 * y están pensados para que el texto entre en CardPreview sin scroll.
 */
import { z } from "zod";

export const cardSchema = z.object({
  front: z.string().trim().min(1).max(150),
  back: z.string().trim().min(1).max(250),
});
