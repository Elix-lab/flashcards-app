import {z} from 'zod'

export const topicSchema = z.object({
    title: z.string().trim().min(1).max(25),
    description: z.string().trim().min(1).max(60)
})

export const topicParamsSchema = z.object({
    topicId: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid Topic ID')
})