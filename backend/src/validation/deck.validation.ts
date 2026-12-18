/*
 * Validaciones (Zod) de decks.
 * Los límites (25 / 60 caracteres) coinciden con los del frontend
 * (frontend/src/validation/deck.validation.ts); si cambiás uno, cambiá el otro.
 */
import {z} from 'zod'

// Body para crear/editar un deck.
export const deckSchema = z.object({
    title: z.string().trim().min(1).max(25),
    description: z.string().trim().min(1).max(60)
})

// Params de la URL: :deckId tiene que ser un ObjectId de Mongo (24 caracteres hexadecimales).
// Si no se valida, Mongoose tira un CastError al buscar con un id mal formado.
export const deckParamsSchema = z.object({
    deckId: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid Deck ID')
})
