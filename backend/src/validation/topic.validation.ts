/*
 * Validaciones (Zod) de topics.
 * Los límites (25 / 60 caracteres) coinciden con los del frontend
 * (frontend/src/validation/topic.validation.ts); si cambiás uno, cambiá el otro.
 */
import {z} from 'zod'

// Body para crear/editar un topic.
export const topicSchema = z.object({
    title: z.string().trim().min(1).max(25),
    description: z.string().trim().min(1).max(60)
})

// Params de la URL: :topicId tiene que ser un ObjectId de Mongo (24 caracteres hexadecimales).
export const topicParamsSchema = z.object({
    topicId: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid Topic ID')
})
