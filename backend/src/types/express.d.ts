/*
 * Extiende el tipo Request de Express para que TypeScript sepa que existe `req.user`.
 * requireAuth lo completa con el usuario de Better Auth.
 * Es opcional (?) porque en rutas sin requireAuth no existe; por eso en los
 * controllers se usa `req.user!` (el ! le dice a TS "confiá, acá siempre está").
 */
import { User } from "better-auth";

declare global {
    namespace Express {
        interface Request{
            user?: User
        }
    }
}
