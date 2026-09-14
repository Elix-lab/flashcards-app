import {z} from 'zod'

export const cardSchema = z.object({
    front: z.string().trim().min(1).max(200),
    back: z.string().trim().min(1).max(500)
})