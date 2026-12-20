/*
 * Validación (Zod) del formulario de decks (DeckForm.tsx).
 * Tiene que coincidir con backend/src/validation/deck.validation.ts.
 * Los máximos (25 / 60) también están repetidos en DeckForm como maxLength de los inputs.
 */
import {z} from 'zod'

export const deckSchema = z.object({
    title: z.string().trim().min(1).max(25),
    description: z.string().trim().min(1).max(60)
})
