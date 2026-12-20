/*
 * Validación (Zod) del formulario de topics (TopicForm.tsx).
 * Tiene que coincidir con backend/src/validation/topic.validation.ts.
 * Los máximos (25 / 60) también están repetidos en TopicForm como maxLength de los inputs.
 */
import {z} from 'zod'

export const topicSchema = z.object({
    title: z.string().trim().min(1).max(25),
    description: z.string().trim().min(1).max(60)
})
