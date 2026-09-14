import {z} from 'zod'

export const deckSchema = z.object({
    title: z.string().trim().min(1).max(25),
    description: z.string().trim().min(1).max(60)
})

export const deckParamsSchema = z.object({
    deckId: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid Deck ID')
})