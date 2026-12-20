/*
 * CONFIGURACIÓN DE BETTER AUTH
 * ----------------------------
 * Better Auth maneja todo lo de usuarios: registro, login con email/contraseña,
 * sesiones y cookies. Guarda sus propias colecciones (user, session, account...)
 * en la misma base de MongoDB que usa la app.
 *
 * Este objeto `auth` se usa en dos lugares:
 *   - server.ts: monta las rutas /api/auth/*
 *   - util/requireAuth.ts: lee la sesión del request para proteger la API
 */
import {betterAuth} from 'better-auth'
import { MongoClient } from 'mongodb'
import { mongodbAdapter } from '@better-auth/mongo-adapter'

// URLs desde las que se acepta login cuando la app corre en Vercel.
// Vercel da las URLs sin protocolo (ej: "mi-app.vercel.app"), por eso se le agrega https://.
// El .filter descarta las variables que no estén definidas.
const vercelOrigins = [
    process.env.VERCEL_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL,
    process.env.BETTER_AUTH_URL,
]
    .filter((origin): origin is string => Boolean(origin))
    .map((origin) => origin.startsWith('http') ? origin : `https://${origin}`)

// Better Auth usa el driver nativo de MongoDB (no Mongoose).
// Es una conexión aparte de la de Mongoose (util/database.ts), pero a la misma base.
const client = new MongoClient(process.env.MONGODB_URI!)
const db = client.db()

export const auth = betterAuth({
    // Orígenes desde los que se aceptan requests de auth (protección CSRF).
    trustedOrigins: ["http://localhost:5173", ...vercelOrigins],
    // URL pública del backend. En local se deja undefined y Better Auth la deduce del request.
    baseURL: process.env.BETTER_AUTH_URL ?? (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined),
    database: mongodbAdapter(db,{
        client
    }),
    // Único método de login habilitado: email + contraseña.
    emailAndPassword: {
        enabled: true
    }
})
