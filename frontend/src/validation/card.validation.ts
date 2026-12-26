/*
 * Validación (Zod) del formulario de cards (CardForm.tsx).
 * Tiene que coincidir con backend/src/validation/card.validation.ts.
 * Los máximos (200 / 500) también están repetidos en CardForm como maxLength de los inputs.
 */
import { z } from "zod";

export const cardSchema = z.object({
  front: z.string().trim().min(1).max(200),
  back: z.string().trim().min(1).max(500),
});
