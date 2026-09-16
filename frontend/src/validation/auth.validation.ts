import {z} from 'zod'

export const signUpSchema = z.object({
    name: z.string().trim().min(1).max(15),
    email: z.email(),
    password: z.string().trim().min(8).max(128)
})