/*
 * Validaciones (Zod) de los formularios de SignUp y SignIn.
 * Se chequean en el frontend antes de llamar a Better Auth,
 * para no mandar requests con datos que seguro van a fallar.
 */
import {z} from 'zod'

export const signUpSchema = z.object({
    name: z.string().trim().min(1).max(15),
    email: z.email(),
    password: z.string().trim().min(8).max(128)
})

export const signInSchema = z.object({
    email: z.email(),
    password: z.string().trim().min(8).max(128)
})
