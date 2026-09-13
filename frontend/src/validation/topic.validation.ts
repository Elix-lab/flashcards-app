import {z} from 'zod'

export const topicSchema = z.object({
    title: z.string().trim().min(1).max(25),
    description: z.string().trim().min(1).max(60)
})